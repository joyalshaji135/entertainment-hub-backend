import { Router } from "express";
import { userRegistration, getUserDetails } from "../controller/user.controller.js";

const userRouter = Router();

// Register

userRouter.post("/register", userRegistration);

// get user details
userRouter.get("/get-user-details/:id", getUserDetails);

// Testing Api

userRouter.get("/test", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "User route is working"
    })
});

export default userRouter;