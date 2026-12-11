import dotenv from "dotenv";
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

dotenv.config();

const router = express.Router();

// Absolute path to the frontend's public/GamesImg folder.
const UPLOAD_DIR =
  process.env.UPLOAD_DIR ||
  path.resolve(__dirnamem, "../../../frontend/public/GamesImg");

// Make sure the folder exists
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname).toLowerCase(); // .png, .jpg ...
    cb(null, `${unique}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  },
});

router.post("/", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  // Only the filename goes to the DB. The frontend prepends /GamesImg/.
  res.json({ filename: req.file.filename });
});

export default router;
