const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const cors = require("cors");
const express = require("express");
const multer = require("multer");

const MAX_FILES = 8;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

// The saved extension comes from this list, never from the uploaded file name.
const EXTENSIONS = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/gif": ".gif",
  "image/webp": ".webp",
};

function createApp({
  uploadDir = path.join(__dirname, "uploads"),
  clientOrigin = "http://localhost:3000",
} = {}) {
  fs.mkdirSync(uploadDir, { recursive: true });

  const upload = multer({
    storage: multer.diskStorage({
      destination: uploadDir,
      filename: (req, file, cb) =>
        cb(null, crypto.randomUUID() + EXTENSIONS[file.mimetype]),
    }),
    limits: { files: MAX_FILES, fileSize: MAX_FILE_SIZE },
    fileFilter: (req, file, cb) =>
      file.mimetype in EXTENSIONS
        ? cb(null, true)
        : cb(new multer.MulterError("LIMIT_UNEXPECTED_FILE", file.fieldname)),
  }).array("files", MAX_FILES);

  const app = express();
  app.disable("x-powered-by");
  app.use(cors({ origin: clientOrigin }));
  app.use(
    "/uploads",
    express.static(uploadDir, {
      setHeaders: (res) => res.set("X-Content-Type-Options", "nosniff"),
    })
  );

  app.post("/upload", upload, (req, res) => {
    const files = req.files ?? [];
    res.status(201).json({
      uploadedFiles: files.map((file) => ({ path: `/uploads/${file.filename}` })),
    });
  });

  // Express recognises error handlers by their four arguments.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({
        error: `Upload up to ${MAX_FILES} images (JPEG, PNG, GIF or WebP) of 5 MB or less.`,
      });
    }
    console.error(err);
    return res.status(500).json({ error: "Upload failed" });
  });

  return app;
}

module.exports = { createApp };
