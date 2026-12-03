const express = require("express");
const upload = require("../middleware/uploadMiddleware.js");

const {
  createPost,
  getAllPost,
  getSinglePost,
  deletePost,
  updatePost,
} = require("../controllers/postController.js");

const authMiddleware = require("../middleware/authMiddleware.js");

const router = express.Router();

router.post("/", authMiddleware, upload.single("image"), createPost);
router.get("/", authMiddleware, getAllPost);
router.get("/:id", authMiddleware, getSinglePost);
router.put("/:id", authMiddleware, upload.single("image"), updatePost);
router.delete("/:id", authMiddleware, deletePost);

module.exports = router;
