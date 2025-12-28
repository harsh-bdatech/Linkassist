/**
 * Seed script to create initial admin user
 *
 * Run with: node lib/seed.js
 *
 * Make sure to set MONGODB_URI in .env.local before running
 */

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { config } from "dotenv";

// Load .env.local file
config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Please define MONGODB_URI in .env.local");
  process.exit(1);
}

// Define User schema inline for seed script
const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, default: "admin" },
  },
  { timestamps: true }
);

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    const User = mongoose.models.User || mongoose.model("User", UserSchema);

    // Check if admin exists
    const existingAdmin = await User.findOne({ email: "admin@linkassist.ai" });

    if (existingAdmin) {
      console.log("Admin user already exists");
      process.exit(0);
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash("Admin@123", 12);

    await User.create({
      name: "Admin",
      email: "admin@linkassist.ai",
      password: hashedPassword,
      role: "admin",
    });

    console.log("✅ Admin user created successfully!");
    console.log("📧 Email: admin@linkassist.ai");
    console.log("🔑 Password: Admin@123");
    console.log("\n⚠️  Please change the password after first login!");
  } catch (error) {
    console.error("Error seeding database:", error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
