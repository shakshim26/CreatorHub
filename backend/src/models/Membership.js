const mongoose = require("mongoose");
const membershipSchema = new mongoose.Schema(
  {
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Creators",
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      default: "Exclusive Membership",
    },
    price: {
      type: Number,
      required: true,
      min: 1,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    benefits: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

const Membership = mongoose.model("Membership", membershipSchema);
module.exports = Membership;
