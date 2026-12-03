const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "creator",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      default: "",
    },
    access: {
      type: String,
      enum: ["public", "members"],
      default: "public",
    },
  },
  {
    timestamps: true,
  },
);

const Post = mongoose.model("post", postSchema);
module.exports = Post;
