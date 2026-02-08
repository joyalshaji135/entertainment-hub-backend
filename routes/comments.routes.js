import { Router } from "express";

import * as commentController from "../controller/comments.controller.js";

const commentsRouter = Router();

// Add Comment
commentsRouter.post("/add", commentController.addComment);

// Get All Comments
commentsRouter.get("/get", commentController.getAllComments);

// Edit Comment
commentsRouter.put("/edit/:id", commentController.editComment);

// Delete Comment
commentsRouter.delete("/delete/:id", commentController.deleteComment);

export default commentsRouter;