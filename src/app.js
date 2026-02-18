import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import mongoose from "mongoose";
import passport from "passport";

import { initializePassport } from "./config/passport.js";
import sessionsRouter from "./routes/sessions.router.js";
import usersRouter from "./routes/users.router.js";
import productsRouter from "./routes/products.router.js";
import cartsRouter from "./routes/carts.router.js";
import { isAppError } from "./utils/errors.js";
import cors from "cors";

import path from "path";
import { fileURLToPath } from "url";


dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// servir front
app.use(express.static(path.join(__dirname, "../public")));



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

initializePassport();
app.use(passport.initialize());

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/sessions", sessionsRouter);
app.use("/api/users", usersRouter);
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

app.use(cors({
  origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
  credentials: true
}));


const PORT = process.env.PORT || 8080;

try {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
} catch (err) {
  console.error("DB connect error:", err.message);
  process.exit(1);
}


app.use((err, req, res, next) => {
  console.error(err);

  if (isAppError(err)) {
    return res.status(err.statusCode).json({
      status: "error",
      code: err.code,
      error: err.message,
      details: err.details ?? undefined,
    });
  }

  return res.status(500).json({
    status: "error",
    code: "INTERNAL",
    error: "Unexpected error",
  });
});
