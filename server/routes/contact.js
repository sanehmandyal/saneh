import { Router } from "express";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import Contact from "../models/Contact.js";
import { sendInquiryNotifications } from "../utils/notify.js";

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Stricter rate limiter: 5 submissions per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many messages sent. Please wait a few minutes before trying again." },
});

// Strip HTML tags and control characters while keeping plain text readable
function sanitizeString(v, maxLen) {
  if (typeof v !== "string") return "";
  return v
    .replace(/<[^>]*>?/gm, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

// POST /api/contact
router.post("/", contactLimiter, async (req, res) => {
  // Validate req.body is a plain JSON object to prevent prototype pollution or NoSQL injection
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Invalid request payload." });
  }

  const { name, email, projectType, message, website } = req.body;

  // Honeypot field: bots fill the invisible "website" input. Quietly succeed without saving.
  if (website) {
    return res.status(201).json({ ok: true });
  }

  // Type checks - ensure incoming fields are primitive strings
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof projectType !== "string" ||
    typeof message !== "string"
  ) {
    return res.status(400).json({ message: "Invalid input types." });
  }

  const cleanData = {
    name: sanitizeString(name, 100),
    email: email.trim().toLowerCase().slice(0, 200),
    projectType: sanitizeString(projectType, 80),
    message: sanitizeString(message, 2000),
  };

  const errors = {};
  if (cleanData.name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!EMAIL_RE.test(cleanData.email)) errors.email = "Please enter a valid email address.";
  if (!cleanData.projectType) errors.projectType = "Please select a project type.";
  if (cleanData.message.length < 10) errors.message = "Message must be at least 10 characters.";

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: "Validation error.", errors });
  }

  try {
    if (mongoose.connection.readyState === 1) {
      await Contact.create({
        ...cleanData,
        ip: req.ip || req.socket.remoteAddress || "unknown",
      });
    } else {
      console.log("[contact:dev] Received message (DB offline):", {
        name: cleanData.name,
        email: cleanData.email,
        projectType: cleanData.projectType,
      });
    }

    // Fire phone/email notifications asynchronously without blocking response
    sendInquiryNotifications(cleanData).catch((err) =>
      console.error("[notify] unexpected error:", err.message)
    );

    return res.status(201).json({ ok: true, message: "Thank you for reaching out!" });
  } catch (err) {
    console.error("[contact] error saving message:", err.message);
    return res.status(500).json({ message: "Could not send your message. Please try again later." });
  }
});

export default router;
