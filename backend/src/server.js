import dotenv from "dotenv";

import express from "express";
import cors from "cors";
import connectDB from "./model/connect.js";
import game from "./model/game.js";
import category from "./model/category.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// GET - Fetch all Games
app.get("/games", async (req, res) => {
  try {
    const result = await game.find();

    if (!result) {
      return res.status(404).json({
        message: "No games found",
      });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// GET (id) - Fetch Game by ID
app.get("/games", async (req, res) => {
  try {
    const result = await game.find();

    if (!result) {
      return res.status(404).json({
        message: "No games found",
      });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// POST - Add New Games
app.post("/games", async (req, res) => {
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

// PUT - Update Game by ID
app.put("/games/:id", async (req, res) => {
  try {
    const result = await game.findByIdAndUpdate(req.params.id, req.body);

    res.status(404).json({
      message: "Update Failed.",
    });

    res.status(200).json({
      message: "Record Updated Successfully",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// DELETE - Delete Game by ID
app.delete("/games/:id", async (req, res) => {
  try {
    const result = await game.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Game Deleted Successfully.",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      message: "Delete Failed: " + error.message,
    });
  }
});

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on Port: ${PORT}`);
    });
  } catch (error) {
    console.log("Server Error:", error.message);
  }
};

startServer();
