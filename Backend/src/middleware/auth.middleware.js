const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const tokenBlacklistModel = require("../models/blacklist.model");
async function loginUser(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(400).json({
      message: "Token Not provided",
    });
  }

  try {
    const decodeUser = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodeUser;
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const blacklisted = await tokenBlacklistModel.findOne({
      tokenHash,
    });
    if (blacklisted) {
      return res.status(401).json({
        message: "Token has been revoked. Please login again.",
      });
    }

    next();
  } catch (error) {
    console.log("Error in auth middleware:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token. Please login again.",
    });
  }
}

module.exports = { loginUser };
