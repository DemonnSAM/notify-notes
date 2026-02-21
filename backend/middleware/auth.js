const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  console.log("Auth middleware hit");

  const authHeader = req.headers.authorization;
  console.log("Header:", authHeader);

  if (!authHeader) {
    console.log("No header");
    return res.status(401).json({ msg: "No token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded:", decoded);

    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT ERROR:", err.message);
    return res.status(401).json({ msg: "Token invalid" });
  }
};