const upload = require("../middleware/uploadMiddleware.js");
const express = require("express");
const {
  createCreatorProfile,
  getAllCreators,
  getCreatorProfile,
  getMyCreatorProfile,
  updateCreatorProfile,
} = require("../controllers/creatorController.js");
const authMiddleware = require("../middleware/authMiddleware.js");

const router = express.Router();

router.post(
  "/profile",
  authMiddleware,
  upload.single("image"),
  createCreatorProfile,
);

router.get("/", getAllCreators);

router.get("/me", authMiddleware, getMyCreatorProfile);

router.get("/:id", getCreatorProfile);

router.put(
  "/profile",
  authMiddleware,
  upload.single("image"),
  updateCreatorProfile,
);

module.exports = router;
