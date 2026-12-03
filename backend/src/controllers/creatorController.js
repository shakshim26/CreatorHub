const Creator = require("../models/Creator");
const User = require("../models/User");
const uploadToCloudinary = require("../utils/uploadToCloudinary.js");

const createCreatorProfile = async (req, res, next) => {
  try {
    // Get logged-in user's ID from JWT
    const userId = req.userId;

    // Find the logged-in user
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Only creators can create a creator profile
    if (user.role !== "creator") {
      return res.status(403).json({
        success: false,
        message: "Only creators can create a creator profile",
      });
    }

    // Check if creator profile already exists
    const existingCreator = await Creator.findOne({
      user: userId,
    });

    if (existingCreator) {
      return res.status(409).json({
        success: false,
        message: "Creator profile already exists",
      });
    }

    const { bio, category, socialLinks } = req.body;

    let profileImage = "";

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      profileImage = result.secure_url;
    }

    // Create creator profile
    const creator = await Creator.create({
      user: userId,
      bio,
      profileImage,
      category,
      socialLinks,
    });

    res.status(201).json({
      success: true,
      message: "Creator profile created successfully",
      creator,
    });
  } catch (error) {
    next(error);
  }
};

const getAllCreators = async (req, res, next) => {
  try {
    const creators = await Creator.find().populate("user", "username");

    res.status(200).json({
      success: true,
      creators,
    });
  } catch (error) {
    next(error);
  }
};

const getCreatorProfile = async (req, res, next) => {
  try {
    const creator = await Creator.findById(req.params.id).populate(
      "user",
      "username",
    );
    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "creator profile not found",
      });
    }
    res.status(200).json({
      success: true,
      creator,
    });
  } catch (error) {
    next(error);
  }
};

const getMyCreatorProfile = async (req, res, next) => {
  try {
    const userId = req.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.role !== "creator") {
      return res.status(403).json({
        success: false,
        message: "Only creators can access creator dashboard",
      });
    }

    const creator = await Creator.findOne({
      user: userId,
    }).populate("user", "username");

    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator profile not found",
      });
    }

    res.status(200).json({
      success: true,
      creator,
    });
  } catch (error) {
    next(error);
  }
};

const updateCreatorProfile = async (req, res, next) => {
  try {
    const userId = req.userId;
    const creator = await Creator.findOne({ user: userId });
    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator Profile Not Found",
      });
    }
    const { bio, category, socialLinks } = req.body;

    creator.bio = bio ?? creator.bio;
    creator.category = category ?? creator.category;
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      creator.profileImage = result.secure_url;
    }

    if (socialLinks) {
      creator.socialLinks.instagram =
        socialLinks.instagram ?? creator.socialLinks.instagram;

      creator.socialLinks.youtube =
        socialLinks.youtube ?? creator.socialLinks.youtube;
    }

    await creator.save();

    res.status(200).json({
      success: true,
      message: "Creator Profile Update Successfully",
      creator,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCreatorProfile,
  getAllCreators,
  getCreatorProfile,
  getMyCreatorProfile,
  updateCreatorProfile,
};
