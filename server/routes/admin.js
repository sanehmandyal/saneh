import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import Contact from "../models/Contact.js";
import { verifyAdmin } from "../middleware/auth.js";

const router = Router();

// Hardened brute-force limiter: 5 attempts per 15 minutes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many login attempts. Please try again after 15 minutes." },
});

// POST /api/admin/login
router.post("/login", loginLimiter, async (req, res) => {
  const jwtSecret = process.env.JWT_SECRET;
  const adminUser = process.env.ADMIN_USERNAME;
  const storedHash = process.env.ADMIN_PASSWORD_HASH;

  if (!jwtSecret || !adminUser || !storedHash) {
    return res.status(503).json({ message: "Admin authentication is not configured." });
  }

  const { username, password } = req.body || {};

  if (!username || typeof username !== "string" || !password || typeof password !== "string") {
    return res.status(400).json({ message: "Username and password are required." });
  }

  // Compare username safely
  if (username.trim() !== adminUser) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const isValid = await bcrypt.compare(password, storedHash);
  if (!isValid) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const token = jwt.sign({ username: adminUser, role: "admin" }, jwtSecret, {
    expiresIn: "24h",
  });

  return res.json({ ok: true, token, expiresIn: 86400 });
});

// GET /api/admin/messages (Protected)
router.get("/messages", verifyAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: "Database not connected." });
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const skip = (page - 1) * limit;

    const [messages, total] = await Promise.all([
      Contact.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Contact.countDocuments(),
    ]);

    return res.json({
      ok: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      messages,
    });
  } catch (err) {
    console.error("[admin] error retrieving messages:", err.message);
    return res.status(500).json({ message: "Server error." });
  }
});

// DELETE /api/admin/messages/:id (Protected)
router.delete("/messages/:id", verifyAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: "Database not connected." });
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid message ID." });
    }

    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Message not found." });
    }

    return res.json({ ok: true, message: "Message deleted successfully." });
  } catch (err) {
    console.error("[admin] error deleting message:", err.message);
    return res.status(500).json({ message: "Server error." });
  }
});

// PATCH /api/admin/messages/:id/read (Protected)
router.patch("/messages/:id/read", verifyAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: "Database not connected." });
    }

    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid message ID." });
    }

    const read = typeof req.body?.read === "boolean" ? req.body.read : true;
    const updated = await Contact.findByIdAndUpdate(
      id,
      { $set: { read } },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ message: "Message not found." });
    }

    return res.json({ ok: true, message: updated });
  } catch (err) {
    console.error("[admin] error updating message:", err.message);
    return res.status(500).json({ message: "Server error." });
  }
});

export default router;
