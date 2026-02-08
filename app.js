import express from "express";

import dotenv from "dotenv";

import userRouter from "./routes/user.routes.js";

import authRouter from "./routes/auth.routes.js";

import auth from "./middleware/auth.js";

import wishListRouter from "./routes/wish-list.routes.js";

import commentsRouter from "./routes/comments.routes.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Routes
// User Routes

app.use("/user", userRouter);

app.use("/auth", authRouter);

app.use(auth);

app.use("/wish-list", wishListRouter);

app.use("/comments", commentsRouter);

// Api health Check
app.get("/health", async (req, res) => {
  try {
    return res.status(200).json({
      status: "success",
      message: "API is healthy",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
});

export default app;
