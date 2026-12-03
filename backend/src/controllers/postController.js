const post = require("../models/Post.js");
const creator = require("../models/Creator.js");
const Creator = require("../models/Creator.js");
const Post = require("../models/Post.js");
const { populate } = require("../models/User.js");
const uploadToCloudinary = require("../utils/uploadToCloudinary.js");

const createPost = async (req, res, next) => {
  try {
    const userId = req.userId;
    const creator = await Creator.findOne({
      user: userId,
    });
    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator profile not found",
      });
    }

    const { title, content, access } = req.body;

    // Image URL will be stored here
    let image = "";

    // If creator uploaded an image
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      image = result.secure_url;
    }

    // Create post
    const post = await Post.create({
      creator: creator._id,
      title,
      content,
      image,
      access,
    });
    res.status(201).json({
      success: true,
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    next(error);
  }
};

const getAllPost = async (req, res, next) => {
  try {
    const posts = await Post.find().populate({
      path: "creator",
      select: "bio profileImage category user",
      populate: {
        path: "user",
        select: "username",
      },
    });

    res.status(200).json({
      success: true,
      count: posts.length,
      posts,
    });
  } catch (error) {
    next(error);
  }
};

// const getSinglePost = async (req, res, next) => {
//   try {
//     const post = await post
//       .findById(req.params.id)
//       .populate("creator", "bio profileImage category")
//       .populate("creator.user", "name");

//     if (!post) {
//       return res.status(404).json({
//         success: false,
//         message: "Post not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       post,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

const getSinglePost = async (req, res, next) => {
  try {
    const foundPost = await Post.findById(req.params.id).populate({
      path: "creator",
      select: "bio profileImage category user",
      populate: {
        path: "user",
        select: "username",
      },
    });

    if (!foundPost) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    // Prevent exposing member-only posts publicly.
    if (foundPost.access === "members") {
      return res.status(403).json({
        success: false,
        message: "Membership required to view this post",
      });
    }

    res.status(200).json({
      success: true,
      post: foundPost,
    });
  } catch (error) {
    next(error);
  }
};

const deletePost = async (req, res, next) => {
  try {
    const userId = req.userId;
    const creator = await Creator.findOne({
      user: userId,
    });

    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator profile not found",
      });
    }

    // Find the post
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    if (post.creator.toString() !== creator._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete this post",
      });
    }
    await Post.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const updatePost = async (req, res, next) => {
  try {
    const userId = req.userId;

    // Find creator
    const creator = await Creator.findOne({
      user: userId,
    });

    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator profile not found",
      });
    }

    // Find post
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found",
      });
    }

    // Check post ownership
    if (post.creator.toString() !== creator._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own post",
      });
    }

    // Get text data
    const { title, content, access } = req.body;

    // Update text fields
    post.title = title ?? post.title;
    post.content = content ?? post.content;
    post.access = access ?? post.access;

    // If new image is uploaded
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      post.image = result.secure_url;
    }

    await post.save();

    res.status(200).json({
      success: true,
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPost,
  getAllPost,
  getSinglePost,
  deletePost,
  updatePost,
};
