import User from "../models/user_models.js";

export const authCallback = async (req, res) => {
    try {
        const { id, firstName, lastName, imageUrl } = req.body;

        const user = await User.findOne({
            clerkId: id
        });

        if (!user) {
            await User.create({
                clerkId: id,
                fullname: `${firstName || ""} ${lastName || ""}`.trim(),
                avatar: imageUrl
            });
        }
        res.status(200).json({ success: true });
    } catch (error) {
        console.log("Error in auth callback", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

