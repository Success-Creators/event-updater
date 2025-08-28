const express = require("express");
const path = require("path");
const multer = require("multer");
const cors = require("cors");

const app = express();
app.use(cors());

// Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Ensure GET / returns index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Storage config for multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Upload folder
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// Route to handle form submission
app.post(
  "/upload",
  upload.fields([
    { name: "poster", maxCount: 1 },
    { name: "brochure", maxCount: 1 },
    { name: "attachments", maxCount: 10 },
  ]),
  (req, res) => {
    console.log("Form Data:", req.body);
    console.log("Files Uploaded:", req.files);
    res.send("✅ Event uploaded successfully!");
  }
);

app.listen(5000, () => {
  console.log("✅ Server running at http://localhost:5000");
});
