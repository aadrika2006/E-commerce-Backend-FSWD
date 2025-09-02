import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import orderRoutes from "./routes/orderRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";
dotenv.config();
const app = express();
// Middleware
app.use(express.json());
// Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
// Connect DB & Start Server
mongoose.connect(process.env.MONGO_URI)
.then(() => {
 console.log("MongoDB connected");
 app.listen(5000, () => console.log("Server running on port 5000"));
})
.catch(err => console.error(err));