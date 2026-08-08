import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        fullname: {
            type: String,
            required: true
        },
        avatar: {
            type: String,
            required: true
        },
        clerkId: {
            type: String,
            required: true
        },

    },
    { timestamps: true }
)

const User = mongoose.model("User", UserSchema);
export default User;