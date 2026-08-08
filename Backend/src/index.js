import express from "express";
import 'dotenv/config';
import { clerkMiddleware } from '@clerk/express'
import fileUpload from "express-fileupload"
import path from "path";



import connectDB from './lib/db.js'
import userRoutes from "./Routes/user_routes.js";
import authRoutes from "./Routes/auth_routes.js";
import adminRoutes from "./Routes/admin_routes.js";
import songRoutes from "./Routes/song_routes.js";
import albumRoutes from "./Routes/album_routes.js";
import statsRoutes from "./Routes/stats_routes.js";


const __dirname = path.resolve();
const app = express();
const PORT = process.env.PORT || 5000;
app.use(clerkMiddleware());
app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: path.join(__dirname, "temp")
}));

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/songs", songRoutes);
app.use("/api/albums", albumRoutes);
app.use("/api/stats", statsRoutes);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});