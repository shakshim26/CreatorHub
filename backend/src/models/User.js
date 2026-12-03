// const mongoose = require("mongoose");
// const userSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       lowercase: true,
//       unique: true,
//       trim: true,
//     },
//     password: {
//       type: String,
//       minlength: 6,
//       required: true,
//     },
//     role: {
//       type: String,
//       enum: ["supporter", "creator"],
//       default: "supporter",
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// const User = mongoose.model("User", userSchema);

// module.exports = User;

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    username: {
      type: String,
      required: true,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
      minlength: 3,
      maxlength: 30,
      match: /^[a-z0-9._]+$/,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      minlength: 6,
      required: true,
    },

    role: {
      type: String,
      enum: ["supporter", "creator"],
      default: "supporter",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);
