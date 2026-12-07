import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import contactRoutes from "./routes/contact.js";
import adminRoutes from "./routes/admin.js";

const app = express();
const PORT = process.env.PORT || 5000;
const IS_PROD = process.env.NODE_ENV === "production";

// Parse allowed origins (never wildcard all *.vercel.app domains)
const envOrigins = (process.env.CLIENT_ORIGIN || "")
  .split(",")
  .map((s) => s.trim().replace(/\/$/, ""))
  .filter(Boolean);

const defaultOrigins = [
  "https://saneh-delta.vercel.app",
  ...(!IS_PROD ? ["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"] : []),
];

const allowedOrigins = Array.from(new Set([...envOrigins, ...defaultOrigins]));

// Trust front-facing proxies (Render / Vercel / Nginx) for accurate client IP rate limiting
app.set("trust proxy", 1);

// Security Headers with Helmet
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", ...allowedOrigins],
        frameAncestors: ["'none'"], // Prevent clickjacking
      },
    },
    frameguard: { action: "deny" },
    noSniff: true,
    xssFilter: true,
    hidePoweredBy: true,
  })
);

// Strict CORS Configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or same-origin)
      if (!origin) return callback(null, true);
      const normalizedOrigin = origin.replace(/\/$/, "");
      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }
      return callback(new Error("CORS policy violation: origin not allowed."), false);
    },
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Body parser with strict size limit to prevent Denial of Service (DoS)
app.use(express.json({ limit: "20kb" }));

// Global API Rate Limiter: max 150 requests per 15 minutes per IP
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 150,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests from this IP. Please try again later." },
});
app.use("/api", globalLimiter);

// Health check endpoint
app.get("/api/health", (_req, res) =>
  res.json({
    ok: true,
    db: mongoose.connection.readyState === 1 ? "connected" : "not connected",
    env: IS_PROD ? "production" : "development",
  })
);

// Mount feature routes
app.use("/api/contact", contactRoutes);
app.use("/api/admin", adminRoutes);

// Catch-all 404 handler
app.use((_req, res) => res.status(404).json({ message: "Endpoint not found." }));

// Global error handler - never leaks stack traces or debug info
app.use((err, _req, res, _next) => {
  if (err.message && err.message.includes("CORS")) {
    return res.status(403).json({ message: "Forbidden by CORS policy." });
  }
  if (!IS_PROD) {
    console.error("[error:dev]", err);
  }
  return res.status(err.status || 500).json({
    message: IS_PROD ? "An unexpected error occurred." : err.message || "Server error.",
  });
});

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000,
      });
      console.log("MongoDB connected");
    } catch (e) {
      console.error("MongoDB connection failed - continuing without database:", e.message);
    }
  } else {
    console.log("MONGODB_URI not set - contact messages will only be logged.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`API running on http://localhost:${PORT} [mode: ${IS_PROD ? "production" : "development"}]`);
  });
}

start();
