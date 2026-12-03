const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema(
  {
    supporterId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    creatorId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    membershipId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      required: true,
      unique: true,
    },

    startDate: {
      type: Date,
      default: Date.now,
    },

    expiryDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["active", "expired", "cancelled"],
      default: "active",
    },
  },
  {
    timestamps: true,
  },
);

subscriptionSchema.index({
  supporterId: 1,
  creatorId: 1,
  expiryDate: 1,
});

const Subscription = mongoose.model("Subscription", subscriptionSchema);

module.exports = Subscription;
