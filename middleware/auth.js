import User from "../models/user.model.js";
import logger from "../utils/logger.js";
import { verifyToken } from "../config/jwt.js";

const auth = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authorization token missing" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = verifyToken(token);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    logger.info("User authenticated successfully");

    req.user = user;
    next();
  } catch (error) {
    logger.error("JWT Auth Error: %o", error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default auth;
