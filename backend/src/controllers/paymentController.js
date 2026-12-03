const crypto = require("crypto");
const mongoose = require("mongoose");

const razorpay = require("../config/razorpay.js");
const Payment = require("../models/paymentModel.js");
const Subscription = require("../models/subscriptionModel.js");
const Membership = require("../models/Membership.js");

// ==========================================
// 1. CREATE RAZORPAY ORDER
// ==========================================

const createOrder = async (req, res) => {
  try {
    // Debugging
    console.log("PAYMENT API CALLED");
    console.log("User ID:", req.userId);
    console.log("User fields:", Object.keys(req.user || {}));
    console.log("Token received:", Boolean(req.headers.authorization));

    const { membershipId, creatorId } = req.body;

    const supporterId = req.userId;

    if (!supporterId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (
      !mongoose.isValidObjectId(supporterId) ||
      !mongoose.isValidObjectId(membershipId) ||
      !mongoose.isValidObjectId(creatorId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid user, membership or creator ID",
      });
    }

    // Find membership
    const membership = await Membership.findById(membershipId);

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Membership not found",
      });
    }

    // Verify creator membership
    if (String(membership.creator) !== String(creatorId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid creator membership",
      });
    }

    // Check existing active subscription
    const existingSubscription = await Subscription.findOne({
      supporterId,
      creatorId,
      status: "active",
      expiryDate: { $gt: new Date() },
    });

    if (existingSubscription) {
      return res.status(400).json({
        success: false,
        message: "You already have an active membership",
      });
    }

    // Convert rupees into paise
    const amount = Math.round(Number(membership.price) * 100);

    if (!Number.isSafeInteger(amount) || amount < 100) {
      return res.status(400).json({
        success: false,
        message: "Invalid membership price",
      });
    }

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount,
      currency: "INR",

      receipt: `ch_${crypto.randomBytes(12).toString("hex")}`,

      notes: {
        creatorId: String(creatorId),
        supporterId: String(supporterId),
        membershipId: String(membershipId),
      },
    });

    // Save pending payment
    await Payment.create({
      supporterId,
      creatorId,
      membershipId,
      razorpayOrderId: order.id,
      amount,
      currency: "INR",
      status: "pending",
    });

    return res.status(200).json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID,
      order,
    });
  } catch (error) {
    console.error("Create Order Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to create payment order",
    });
  }
};

// ==========================================
// 2. VERIFY RAZORPAY PAYMENT
// ==========================================

const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    // Existing authentication middleware
    const supporterId = req.userId;

    if (!supporterId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (
      typeof razorpay_order_id !== "string" ||
      typeof razorpay_payment_id !== "string" ||
      typeof razorpay_signature !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment details",
      });
    }

    // Find payment
    const payment = await Payment.findOne({
      razorpayOrderId: razorpay_order_id,
      supporterId,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found",
      });
    }

    // Generate expected signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(payment.razorpayOrderId + "|" + razorpay_payment_id)
      .digest("hex");

    const expected = Buffer.from(expectedSignature);
    const received = Buffer.from(razorpay_signature);

    // Secure signature verification
    if (
      expected.length !== received.length ||
      !crypto.timingSafeEqual(expected, received)
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    // Prevent duplicate membership activation
    if (payment.status === "success") {
      if (payment.razorpayPaymentId !== razorpay_payment_id) {
        return res.status(400).json({
          success: false,
          message: "Payment ID mismatch",
        });
      }

      const subscription = await Subscription.findOne({
        paymentId: payment._id,
      });

      if (subscription) {
        return res.status(200).json({
          success: true,
          message: "Payment already verified",
          subscription,
        });
      }
    }

    // Verify payment directly with Razorpay
    const razorpayPayment = await razorpay.payments.fetch(razorpay_payment_id);

    if (
      razorpayPayment.status !== "captured" ||
      razorpayPayment.order_id !== payment.razorpayOrderId ||
      razorpayPayment.amount !== payment.amount ||
      razorpayPayment.currency !== payment.currency
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment capture could not be confirmed",
      });
    }

    // Start MongoDB transaction
    const session = await mongoose.startSession();

    let subscription;

    try {
      await session.withTransaction(async () => {
        const currentPayment = await Payment.findById(payment._id).session(
          session,
        );

        if (!currentPayment) {
          throw new Error("Payment record not found");
        }

        // Check duplicate verification
        const existing = await Subscription.findOne({
          paymentId: currentPayment._id,
        }).session(session);

        if (existing) {
          subscription = existing;
          return;
        }

        // Basic Membership: 30 days
        const startDate = new Date();

        const expiryDate = new Date(
          startDate.getTime() + 30 * 24 * 60 * 60 * 1000,
        );

        // Activate membership
        const created = await Subscription.create(
          [
            {
              supporterId: currentPayment.supporterId,
              creatorId: currentPayment.creatorId,
              membershipId: currentPayment.membershipId,
              paymentId: currentPayment._id,
              startDate,
              expiryDate,
              status: "active",
            },
          ],
          { session },
        );

        subscription = created[0];

        // Update payment status
        currentPayment.razorpayPaymentId = razorpay_payment_id;

        currentPayment.status = "success";

        await currentPayment.save({ session });
      });
    } finally {
      await session.endSession();
    }

    return res.status(200).json({
      success: true,
      message: "Payment successful. Membership activated!",
      subscription,
    });
  } catch (error) {
    console.error("Payment Verification Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to confirm membership activation",
    });
  }
};

// ==========================================
// 3. CHECK MEMBERSHIP STATUS
// ==========================================

const checkMembershipStatus = async (req, res) => {
  try {
    const { creatorId } = req.params;

    // Existing authentication middleware
    const supporterId = req.userId;

    if (!supporterId) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    if (!mongoose.isValidObjectId(creatorId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid creator ID",
      });
    }

    const subscription = await Subscription.findOne({
      supporterId,
      creatorId,
      status: "active",
      expiryDate: { $gt: new Date() },
    }).sort({
      expiryDate: -1,
    });

    return res.status(200).json({
      success: true,
      isMember: Boolean(subscription),
      subscription,
    });
  } catch (error) {
    console.error("Membership Status Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to check membership status",
    });
  }
};

// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
  createOrder,
  verifyPayment,
  checkMembershipStatus,
};
