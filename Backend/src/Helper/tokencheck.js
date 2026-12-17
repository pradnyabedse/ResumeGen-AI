const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const tokenBlacklistModel = require("../models/blacklist.model");
async function checkUserToken(token) {
  if (!token) return;
  try {
    const decodeUser = jwt.verify(token, process.env.JWT_SECRET);

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    const blacklistedToken = await tokenBlacklistModel.findOne({
      tokenHash,
    });

    if (blacklistedToken) {
      throw new Error("User is already logged out");
    }

    return decodeUser;
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      throw new Error("Your session has expired. Please login again.");
    }

    throw error;
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
module.exports = { checkUserToken, isValidEmail };
