import { clerkClient } from "@clerk/express";

export const protectRoute = async (req, res, next) => {
    if (!req.auth.userId) {
        res.status(401).json({ message: "Unauthorized" })
        return;
    }
    next();
};


export const requireAdmin = async (req, res, next) => {
    try {
        const currentUser = await clerkClient.users.getUser(req.auth.userId);
        const isAdmin = process.env.ADMIN_MAIL === currentUser.primaryEmailAddress.emailAddress;

        if (!isAdmin) {
            res.status(403).json({ message: "Access denied as it requires admin privilege" })
            return;
        }
        next();

    } catch (error) {

    }
}
