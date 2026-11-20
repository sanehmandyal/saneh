import mongoose from "mongoose";

// One document per contact-form submission.
// A future admin panel can list / mark-as-read / delete these.
const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    projectType: { type: String, required: true, trim: true, maxlength: 100 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    read: { type: Boolean, default: false },
    ip: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
