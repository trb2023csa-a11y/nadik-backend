const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  const header = req.header("Authorization");
  if (!header) return res.status(401).send("Access denied");

  const token = header.replace("Bearer ", "");

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.club = verified;
    next();
  } catch {
    res.status(400).send("Invalid token");
  }
};
