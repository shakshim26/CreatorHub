const Subscription = require("../models/Subscription.js");
const Creator = require("../models/Creator.js");
const Membership = require("../models/Membership.js");

const joinCreator = async (req, res, next) => {
  try {
    const userId = req.userId;
    const creatorId = req.params.creatorId;

    const creator = await Creator.findById(creatorId);

    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator not found",
      });
    }

    const membership = await Membership.findOne({
      creator: creatorId,
    });

    if (!membership) {
      return res.status(404).json({
        success: false,
        message: "Membership not found",
      });
    }

    const existingSubscription = await Subscription.findOne({
      user: userId,
      creator: creatorId,
    });

    if (existingSubscription) {
      return res.status(409).json({
        success: false,
        message: "You have already joined this creator",
      });
    }

    const subscription = await Subscription.create({
      user: userId,
      creator: creatorId,
      membership: membership._id,
    });

    res.status(201).json({
      success: true,
      message: "Creator joined successfully",
      subscription,
    });
  } catch (error) {
    next(error);
  }
};

const getMySubscriptions = async (req, res, next) => {
  try {
    const userId = req.userId;

    const subscriptions = await Subscription.find({
      user: userId,
      status: "active",
    })
      .populate({
        path: "creator",
        populate: {
          path: "user",
          select: "name email",
        },
      })
      .populate("membership");

    res.status(200).json({
      success: true,
      subscriptions,
    });
  } catch (error) {
    next(error);
  }
};
const getMyFeed = async (req, res, next) => {
  try {
    const userId = req.userId;

    const subscriptions = await Subscription.find({
      user: userId,
      status: "active",
    }).select("creator");

    const creatorIds = subscriptions.map(
      (subscription) => subscription.creator,
    );

    const posts = await Post.find({
      creator: { $in: creatorIds },
    })
      .populate({
        path: "creator",
        populate: {
          path: "user",
          select: "name email",
        },
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      posts,
    });
  } catch (error) {
    next(error);
  }
};
