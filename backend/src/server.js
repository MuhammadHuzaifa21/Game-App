import dotenv from "dotenv";

import express from "express";
import cors from "cors";
import connectDB from "./models/connect.js";
import categoryRoute from "./routes/categoryRoute.js";
import gamesRoute from "./routes/gamesRoute.js";
import uploadRoute from "./routes/upload.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// -------- //
// CATEGORY //
app.use("/api/categories", categoryRoute);

// ----- //
// GAMES //
app.use("/api/games", gamesRoute);

// ------------ //
// IMAGE UPLOAD
app.use("/upload", uploadRoute);

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log("Server Error:", error.message);
  }
};

startServer();
