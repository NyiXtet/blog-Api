const express = require("express");
const router = express.Router();
const { Author } = require("../models");

// Create Author
router.post("/", async (req, res) => {
  try {
    const { name, email, address } = req.body;
    if (!name || !email) {
      return res.status(400).json({
        status: "fail",
        message: "Name and email are required",
      });
    }
    const author = await Author.create({ name, email, address });
    res.status(201).json({
      status: "success",
      data: { author },
    });
  } catch (err) {
    console.log("create author err >>>", err);

    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Get All Authors
router.get("/", async (req, res) => {
  try {
    const authors = await Author.findAll();

    res.status(200).json({
      status: "success",
      data: { authors },
    });
  } catch (err) {
    console.log("get all authors err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Get One Author
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const author = await Author.findByPk(id);

    if (!author) {
        return res.status(404).json({
            status: "fail",
            message: "Author not found"
        })
    }

    res.status(200).json({
      status: "success",
      data: { author },
    });
  } catch (err) {
    console.log("get one author err >>>", err);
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
    const { name, email, address } = req.body;
    const author = await Author.findByPk(id);
    if (!author) {
        return res.status(404).json({
            status: "fail",
            message: "Author not found"
        })
    }
    await author.update({ name, email, address })

    res.status(201).json({
      status: "success",
      data: { author },
    });
  } catch (err) {
    console.log("patch author err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

// Delete Author
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const author = await Author.findByPk(id);
    if (!author) {
        return res.status(404).json({
            status: "fail",
            message: "Author not found"
        })
    }
    await author.destroy();

    res.status(200).json({
      status: "success",
      message: "Author is deleted successfully!"
    });
  } catch (err) {
    console.log("delete authors err >>>", err);
    const message =
      err?.errors[0]?.message || err?.message || "Internal Server Error";
    res.status(500).json({
      status: "fail",
      message,
    });
  }
});

module.exports = router;
