const mongoose = require("mongoose");

const creatorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    profileImage: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      trim: true,
    },
    socialLinks: {
      instagram: {
        type: String,
        default: "",
      },
      youtube: {
        type: String,
        default: "",
      },
    },
  },
  {
    timestamps: true,
  },
);

const Creator = mongoose.model("creator", creatorSchema);
module.exports = Creator;
