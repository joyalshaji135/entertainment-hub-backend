import mongoose from "mongoose";

const wishListSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    movieId: {
        type: String,
        required: true
    }
});

const WishList = mongoose.model("WishList", wishListSchema);

export default WishList;