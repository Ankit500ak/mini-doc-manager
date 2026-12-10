const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = (req.headers.authorization || "").split(" ")[1];
  if (!token) return res.status(401).json({ message: "Please login first" });

  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET || "secret").userId;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};
