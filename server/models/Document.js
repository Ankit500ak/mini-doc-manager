const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  filePath: String,
  owner: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model("Document", documentSchema);
