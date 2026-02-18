import { Router } from "express";
import * as wishListController from "../controller/wish-list.controller.js";

const wishListRouter = Router();

// Add to WishList
wishListRouter.post("/add", wishListController.addToWishList);

// Get WishList
wishListRouter.get("/get/:userId", wishListController.getWishList);

// Remove from WishList
wishListRouter.post("/remove", wishListController.removeFromWishList);

export default wishListRouter;