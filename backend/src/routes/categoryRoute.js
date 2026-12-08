import express from "express";
const router = express.Router();
import category from "../models/category.js";

// GET
router.get("/", async (req, res) => {
  try {
    const result = await category.find();

    if (!result) {
      return res.status(404).json({
        message: "No Category Found.",
      });
    }

    res.status(200).json({
      message: "Categories Found.",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// GET by ID
router.get("/:id", async (req, res) => {
  try {
    const result = await category.find({ categoryId: req.params.id });

    if (!result) {
      return res.status(404).json({
        message: "No Category Found.",
      });
    }

    res.status(200).json({
      message: "Categories Found.",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const result = await category.create(req.body);

    res.status(200).json({
      message: "Category added successfully.",
      data: result,
    });
  } catch (error) {
    console.log(error.message);
  }
});

export default router;
