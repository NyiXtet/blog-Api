const express = require("express");
const router = express.Router();
const { Category } = require("../models");

// Create Category
router.post("/", async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({
        status: "fail",
        message: "Name is required",
      });
    }
    const category = await Category.create({ name, description });
    res.status(201).json({
      status: "success",
      data: { category },
    });
  } catch (err) {
    console.log("create category err >>>", err);

    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Get All Categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.findAll();

    res.status(200).json({
      status: "success",
      data: { categories },
    });
  } catch (err) {
    console.log("get all categories err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Get One Category
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);

    if (!category) {
        return res.status(404).json({
            status: "fail",
            message: "Category not found"
        })
    }

    res.status(200).json({
      status: "success",
      data: { category },
    });
  } catch (err) {
    console.log("get one category err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Update Author
router.patch("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const category = await Category.findByPk(id);
    if (!category) {
        return res.status(404).json({
            status: "fail",
            message: "Category not found"
        })
    }
    await category.update({ name, description })

    res.status(201).json({
      status: "success",
      data: { category },
    });
  } catch (err) {
    console.log("patch category err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Delete Category
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category) {
        return res.status(404).json({
            status: "fail",
            message: "Category not found"
        })
    }
    await category.destroy();

    res.status(200).json({
      status: "success",
      message: "Category is deleted successfully!"
    });
  } catch (err) {
    console.log("delete category err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

module.exports = router;
