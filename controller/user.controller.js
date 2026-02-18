import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import logger from "../utils/logger.js";

// User Registration
export const userRegistration = async(req, res) => {
    try {
        const userData = req.body;

        // Email Validation

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userData.email)) {
            return res.status(400).json({
                status: "error",
                message: "Invalid email address"
            });
        }

        // already registered email validation

        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser) {
            return res.status(400).json({
                status: "error",
                message: "Email already registered"
            });
        }

        // already registered name validation

        const existingName = await User.findOne({ name: userData.name });
        if (existingName) {
            return res.status(400).json({
                status: "error",
                message: "Name already registered"
            });
        }

        // Password Validation

        if (userData.password.length < 6) {
            return res.status(400).json({
                status: "error",
                message: "Password must be at least 6 characters long"
            });
        }

        // password hashing

        const saltPassword = 10;

        userData.password = await bcrypt.hash(userData.password, saltPassword);

        const user = await User.create(userData);

        logger.info("User registered successfully");
        
        return res.status(201).json({
            status: "success",
            message: "User registration successfully",
            data: user
        });

    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
};

// Change Password
export const changePassword = async(req, res) => {
    try {
        const userId = req.user.id;
        const { oldPassword, newPassword } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }

        const isPasswordValid = await bcrypt.compare(oldPassword, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({
                status: "error",
                message: "Old password is incorrect"
            });
        }

        const saltPassword = 10;

        user.password = await bcrypt.hash(newPassword, saltPassword);

        await user.save();

        return res.status(200).json({
            status: "success",
            message: "Password changed successfully"
        });

    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
};

// Get User Details
export const getUserDetails = async(req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findById(userId);
        return res.status(200).json({
            status: "success",
            message: "User details fetched successfully",
            data: user
        });
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
};