const express = require("express");
const {
  createMembership,
  getMembership,
} = require("../controllers/membershipController.js");

const authMiddleware = require("../middleware/authMiddleware.js");

const router = express.Router();
router.post("/", authMiddleware, createMembership);
router.get("/:creatorId", getMembership);

module.exports = router;
