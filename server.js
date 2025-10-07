import express from "express";
import userRouter from "./user.route.js";
import { connectDB } from "./db.js";

const app = express();

// Middleware to parse JSON
app.use(express.json());
connectDB();
// Routes
app.use("/api/users", userRouter);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
