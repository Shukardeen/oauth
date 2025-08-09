import dotenv from "dotenv";
dotenv.config();
import express from "express";
import path from "path";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.route.js";
import connectdb from "./config/connectdb.js";
const app = express();
const PORT = process.env.PORT || 3000;

const __dirname = path.resolve();

// Middleware (optional)
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//connecting to database
connectdb();

// Basic route
app.get('/', (req, res) => {
  res.render("index.ejs");
});

//auth routes
app.use("/auth", authRouter);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});