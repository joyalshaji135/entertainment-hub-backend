import Comment from "../models/comment.model.js";
import logger from "../utils/logger.js";

// Add Comment
export const addComment = async (req, res) => {
    try {
        const { userId, movieId, comment, rating } = req.body;
        const commentData = new Comment({ userId, movieId, comment, rating });

        // already added comment validation

        const existingComment = await Comment.findOne({ userId, movieId });
        if (existingComment) {
            return res.status(400).json({
                status: "error",
                message: "Comment already added",
            });
        }

        await commentData.save();
        logger.info("Comment added successfully");
        return res.status(201).json({
            status: "success",
            message: "Comment added successfully",
            data: commentData,
        });
    } catch (error) {
        logger.error("Error adding comment: %o", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};

// Get All Comments 
export const getAllComments = async (req, res) => {
    try {
        const comments = await Comment.find();
        return res.status(200).json({
            status: "success",
            message: "Comments fetched successfully",
            data: comments,
        });
    } catch (error) {
        logger.error("Error fetching comments: %o", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};

// Delete Comment
export const deleteComment = async (req, res) => {
    try {
        const { id } = req.params;
        await Comment.findByIdAndDelete(id);
        logger.info("Comment deleted successfully");
        return res.status(200).json({
            status: "success",
            message: "Comment deleted successfully",
        });
    } catch (error) {
        logger.error("Error deleting comment: %o", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};

// Edit Comment
export const editComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { comment } = req.body;
       const commentInfo = await Comment.findByIdAndUpdate(id, { comment });
        logger.info("Comment edited successfully");
        return res.status(200).json({
            status: "success",
            message: "Comment edited successfully",
            data: commentInfo,
        });
    } catch (error) {
        logger.error("Error editing comment: %o", error);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};
