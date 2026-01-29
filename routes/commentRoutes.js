const express = require("express");
const router = express.Router();
const { Post, Comment } = require("../models");

// Create Comment
router.post("/", async (req, res) => {
  try {
    const { post_id, content } = req.body;
    if (!post_id || !content) {
      return res.status(400).json({
        status: "fail",
        message: "All fields are required",
      });
    }
    const comment = await Comment.create({ post_id, content });
    res.status(201).json({
      status: "success",
      data: { comment },
    });
  } catch (err) {
    console.log("create comment err >>>", err);

    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Get All Comments
router.get("/", async (req, res) => {
  try {
    const comments = await Comment.findAll({
        include: [Post]
    });

    res.status(200).json({
      status: "success",
      data: { comments },
    });
  } catch (err) {
    console.log("get all comments err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Update Comment
router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const comment = await Comment.findByPk(id);
    if (!comment) {
        return res.status(404).json({
            status: "fail",
            message: "Comment not found"
        })
    }
    await comment.update({ content });

    res.status(201).json({
      status: "success",
      data: { comment },
    });
  } catch (err) {
    console.log("patch comment err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Delete Comment
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await Comment.findByPk(id);
    if (!comment) {
        return res.status(404).json({
            status: "fail",
            message: "Comment not found"
        })
    }
    await comment.destroy();

    res.status(200).json({
      status: "success",
      message: "Comment is deleted successfully!"
    });
  } catch (err) {
    console.log("delete comment err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

module.exports = router;
