const express = require("express");
const router = express.Router();
const { Post, Author, Category, Comment } = require("../models");

// Create Post
router.post("/", async (req, res) => {
  try {
    const { category_id, author_id, title, content } = req.body;
    if (!category_id || !author_id || !title || !content) {
      return res.status(400).json({
        status: "fail",
        message: "All fields are required",
      });
    }
    const post = await Post.create({ category_id, author_id, title, content });
    res.status(201).json({
      status: "success",
      data: { post },
    });
  } catch (err) {
    console.log("create post err >>>", err);

    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Get All Posts
router.get("/", async (req, res) => {
  try {
    let where ={}
    const category_id = req.query.category_id || 0;
    const author_id = req.query.author_id || 0;
    if (category_id>0)where = {...where, category_id}
    if (author_id>0)where = {...where, author_id}
    const posts = await Post.findAll({
        where,
        include: [Author, Category, Comment]
    });

    res.status(200).json({
      status: "success",
      data: { posts },
    });
  } catch (err) {
    console.log("get all posts err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Get One Post
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findByPk(id, {
        include: [Author, Category, Comment]
    });

    if (!post) {
        return res.status(404).json({
            status: "fail",
            message: "Post not found"
        })
    }

    res.status(200).json({
      status: "success",
      data: { post },
    });
  } catch (err) {
    console.log("get one post err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Update Post
router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { category_id, title, content } = req.body;
    const post = await Post.findByPk(id);
    if (!post) {
        return res.status(404).json({
            status: "fail",
            message: "Post not found"
        })
    }
    await post.update({ category_id, title, content });

    res.status(201).json({
      status: "success",
      data: { post },
    });
  } catch (err) {
    console.log("patch post err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Delete Post
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findByPk(id);
    if (!post) {
        return res.status(404).json({
            status: "fail",
            message: "Post not found"
        })
    }
    await post.destroy();

    res.status(200).json({
      status: "success",
      message: "Post is deleted successfully!"
    });
  } catch (err) {
    console.log("delete post err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

module.exports = router;
