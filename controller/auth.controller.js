import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import logger from "../utils/logger.js";
import { signToken } from "../config/jwt.js";

export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                status: "error",
                message: "Invalid credentials"
            });
        }

        // Login time update network status to online

        user.networkStatus = "online";
        await user.save();

        const token = signToken({ id: user._id });

        logger.info("User logged in successfully");

        res.status(200).json({
            status: "success",
            message: "User logged in successfully",
            user,
            token
        });
    } catch (error) {
        logger.error("User login error: %o", error);
        res.status(500).json({
            status: "error",
            message: "Internal server error",
            response: error.message
        });
    }
}