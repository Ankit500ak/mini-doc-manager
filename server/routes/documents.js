const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Document = require("../models/Document");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth);

const uploadDir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = [".pdf", ".doc", ".docx", ".txt", ".jpg", ".jpeg", ".png"];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) cb(null, true);
    else cb(new Error("Only pdf, doc, docx, txt, jpg, png files allowed"));
  }
});

router.post("/", (req, res) => {
  upload.single("file")(req, res, async (err) => {
    if (err) return res.status(400).json({ message: err.message });
    try {
      const { title, description } = req.body;
      if (!title) {
        if (req.file) fs.unlinkSync(req.file.path);
        return res.status(400).json({ message: "Title is required" });
      }
      if (!req.file) return res.status(400).json({ message: "Please select a file" });

      const doc = await Document.create({
        title,
        description: description || "",
        fileName: req.file.originalname,
        filePath: req.file.filename,
        fileSize: req.file.size,
        owner: req.userId
      });
      res.status(201).json(doc);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  });
});

router.get("/", async (req, res) => {
  try {
    const search = req.query.search || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const filter = { owner: req.userId };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    const total = await Document.countDocuments(filter);
    const documents = await Document.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ documents, page, totalPages: Math.ceil(total / limit) || 1, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const doc = await Document.findOne({ _id: req.params.id, owner: req.userId });
    if (!doc) return res.status(404).json({ message: "Document not found" });

    const filePath = path.join(uploadDir, doc.filePath);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    await doc.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(404).json({ message: "Document not found" });
  }
});

module.exports = router;
