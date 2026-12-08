import express from "express";
const router = express.Router();
import game from "../models/game.js";

// GET
router.get("/", async (req, res) => {
  try {
    const result = await game.find();

    if (!result) {
      return res.status(404).json({
        message: "No games found",
      });
    }

    res.status(200).json({
      message: "Fetched Successfully.",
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
    const result = await game.find({ _id: req.params.id });

    if (!result) {
      return res.status(404).json({
        message: "No game found",
      });
    }

    res.status(200).json({
      message: "Fetched Successfully.",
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
    const result = await game.create(req.body);

    res.status(200).json({
      message: "Record Inserted Successfully.",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// PUT
router.put("/:id", async (req, res) => {
  try {
    const result = await game.findByIdAndUpdate(req.params.id, req.body);

    res.status(200).json({
      message: "Record Updated Successfully.",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const result = await game.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Record Deleted Successfully.",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

export default router;
