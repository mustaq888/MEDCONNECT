import "dotenv/config";
import { pathToFileURL } from "node:url";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import mongoose from "mongoose";
import authRoute from "./Routes/auth.js";
import userRoute from "./Routes/user.js";
import doctorRoute from "./Routes/doctor.js";
import reviewRoute from "./Routes/review.js";
import bookingRoute from "./Routes/booking.js";

const app = express();
const isVercel = Boolean(process.env.VERCEL);
const unavailable = { success: false, message: "MEDCONNECT account service is temporarily unavailable." };
let connection;

async function requireDatabase(req, res, next) {
  if (!process.env.MONGO_URL || !process.env.JWT_SECRET_KEY) {
    return res.status(503).json(unavailable);
  }

  try {
    connection ??= mongoose.connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 5000 });
    await connection;
  } catch {
    connection = undefined;
    console.error("MEDCONNECT database connection failed");
    return res.status(503).json(unavailable);
  }

  next();
}

app.use(cors({ origin: isVercel ? "https://medconnect-vert.vercel.app" : "*" }));
app.use(express.json());
app.use(cookieParser());
app.get("/", (req, res) => res.json({ service: "MEDCONNECT API" }));
app.use("/api/v1/auth", requireDatabase, authRoute);

if (!isVercel) {
  app.use("/api/v1/users", requireDatabase, userRoute);
  app.use("/api/v1/doctors", requireDatabase, doctorRoute);
  app.use("/api/v1/reviews", requireDatabase, reviewRoute);
  app.use("/api/v1/bookings", requireDatabase, bookingRoute);
}

app.use((req, res) => res.status(404).json({ success: false, message: "API route not found." }));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Invalid JSON request." });
  }
  return res.status(500).json({ success: false, message: "Unexpected server error." });
});

if (!isVercel && process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = process.env.PORT || 8000;
  app.listen(port, () => console.log(`Server is running on port ${port}`));
}

export default app;
