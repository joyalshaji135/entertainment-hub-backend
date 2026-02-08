import { Router } from "express";
import { userRegistration } from "../controller/user.controller.js";

const userRouter = Router();

// Register

userRouter.post("/register", userRegistration);

// Testing Api

userRouter.get("/test", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "User route is working"
    })
});

export default userRouter;