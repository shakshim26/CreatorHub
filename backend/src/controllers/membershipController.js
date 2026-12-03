const Membership = require("../models/Membership");
const Creator = require("../models/Creator");

const createMembership = async (req, res, next) => {
  try {
    const userId = req.userId;

    // Find creator profile of logged-in user
    const creator = await Creator.findOne({
      user: userId,
    });

    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator profile not found",
      });
    }

    // Check if creator already has a membership
    const existingMembership = await Membership.findOne({
      creator: creator._id,
    });

    if (existingMembership) {
      return res.status(400).json({
        success: false,
        message: "Membership already exists",
      });
    }

    const { name, price, description, benefits } = req.body;

    const membership = await Membership.create({
      creator: creator._id,
      name,
      price,
      description,
      benefits,
    });

    res.status(201).json({
      success: true,
      message: "Membership created successfully",
      membership,
    });
  } catch (error) {
    next(error);
  }
};

const getMembership = async (req, res, next) => {
  try {
    const membership = await Membership.findOne({
      creator: req.params.creatorId,
    });

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Membership not found",
      });
    }

    res.status(200).json({
      success: true,
      membership,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createMembership,
  getMembership,
};
