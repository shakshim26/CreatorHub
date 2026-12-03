const express = require("express");

const {
  createOrder,
  verifyPayment,
  checkMembershipStatus,
} = require("../controllers/paymentController.js");

const authMiddleware = require("../middleware/authMiddleware.js");

const router = express.Router();

// Create Razorpay Order
router.post("/create-order", authMiddleware, createOrder);

// Verify Payment
router.post("/verify", authMiddleware, verifyPayment);

// Check Membership Status
router.get("/status/:creatorId", authMiddleware, checkMembershipStatus);

module.exports = router;
