# Saneh Mandyal - MERN Stack Developer Portfolio

A modern, responsive, full-stack personal portfolio and client showcase built with React, Vite, Tailwind CSS, Express, and MongoDB.

---

## Architecture

- **`client/`**: React 18 single-page application built with Vite and Tailwind CSS.
  - Fully responsive layout with custom theme support (light and dark mode).
  - Centralized portfolio configuration in `client/src/data/portfolioData.js`.
  - Dedicated project case studies and legal compliance pages (Privacy Policy and Terms & Conditions).
  - Direct WhatsApp and Email contact mechanisms with honeypot bot defense.
- **`server/`**: Hardened Express REST API for handling contact form inquiries and administrative review.
  - Helmet security headers and strict CORS origin validation.
  - XSS sanitization and NoSQL injection prevention.
  - Global and brute-force rate limiters using `express-rate-limit`.
  - Protected admin endpoints with JWT authentication and bcrypt password hashing.
  - MongoDB integration via Mongoose (with offline dev fallback).

---

## Local Development Setup

### 1. Backend Server
```bash
cd server
cp .env.example .env
npm install
npm run dev
```
The API starts on `http://localhost:5000`.

### 2. Frontend Client
```bash
cd client
npm install
npm run dev
```
The development server opens on `http://localhost:5173`.

---

## Environment Variables

### Backend (`server/.env`)
- `PORT`: Server port (default: `5000`)
- `NODE_ENV`: Runtime environment (`development` or `production`)
- `MONGODB_URI`: MongoDB connection string
- `CLIENT_ORIGIN`: Allowed frontend origins for CORS (e.g., `https://sanehmandyal.vercel.app`)
- `JWT_SECRET`: Secret key for signing admin authentication tokens
- `ADMIN_USERNAME`: Admin login username
- `ADMIN_PASSWORD_HASH`: Bcrypt hash for admin authentication

### Frontend (`client/.env`)
- `VITE_API_URL`: Backend API URL (optional when proxying or using same domain)

---

## Production Build & Verification

```bash
cd client
npm run build
```
Build output is generated in `client/dist/`.

---

## License

This repository is maintained by Saneh Mandyal. Code is released under the MIT License.
