import logger from "../utils/logger.js";
import WishList from "../models/wish-list.model.js";
import User from "../models/user.model.js";

// Add to WishList
export const addToWishList = async (req, res) => {
    try {

        const { userId, sourceId } = req.body;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                status: "error",
                message: "User not found"
            });
        }
        
        // already added movie validation

        const existingWishList = await WishList.findOne({ userId, sourceId });
        if (existingWishList) {
            return res.status(400).json({
                status: "error",
                message: "Source already added to wish list"
            });
        }

        const wishList = new WishList({ userId, sourceId });
        await wishList.save();

        logger.info("Source added to wish list successfully");

        return res.status(201).json({
            status: "success",
            message: "Source added to wish list successfully",
            data: wishList
        });
    } catch (error) {
        logger.error("Error adding source to wish list: %o", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
            response: error.message
        });
    }
}

// Get WishList
export const getWishList = async (req, res) => {
    try {
        const Id = req.params.userId;
        console.log(Id);
        
        const wishList = await WishList.find({ userId: Id })
        .populate("userId", "name email")
        .select("-__v -createdAt -updatedAt");
        return res.status(200).json({
            status: "success",
            message: "Wish list fetched successfully",
            data: wishList
        });
    } catch (error) {
        logger.error("Error fetching wish list: %o", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
}

// Remove from WishList
export const removeFromWishList = async (req, res) => {
    try {
        const { userId, movieId } = req.body;
        await WishList.deleteOne({ userId, movieId });
        return res.status(200).json({
            status: "success",
            message: "Movie removed from wish list successfully"
        });
    } catch (error) {
        logger.error("Error removing movie from wish list: %o", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error"
        });
    }
}

