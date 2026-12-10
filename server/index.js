const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());
app.use("/uploads", express.static(__dirname + "/uploads"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/documents", require("./routes/documents"));
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/docmanager")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => console.log("Server running on port 5000"));
  })
  .catch((err) => console.log("MongoDB error:", err.message));
