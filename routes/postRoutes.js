const express = require("express");
const router = express.Router();

const {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getComments,
  addComment
} = require("../controller/postController");

router.get("/", getPosts);
router.get("/:id", getPostById);
router.post("/", createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);

router.get("/:id/comments", getComments);
router.post("/:id/comments", addComment);

module.exports = router;
