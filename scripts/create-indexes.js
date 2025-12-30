import { config } from "dotenv";
// Load .env.local early so that subsequent imports (like lib/db) can use it
config({ path: ".env.local" });

// Use dynamic imports after dotenv config to ensure MONGODB_URI is available
const mongoose = (await import("mongoose")).default;
const { default: dbConnect } = await import("../lib/db.js");
const { default: Post } = await import("../lib/models/Post.js");
const { default: Category } = await import("../lib/models/Category.js");

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Please define MONGODB_URI in .env.local or environment");
  process.exit(1);
}

async function createIndexes() {
  try {
    await dbConnect();
    console.log("Connected to MongoDB — creating indexes...");

    // Create indexes defined in schemas
    await Promise.all([Post.createIndexes(), Category.createIndexes()]);

    console.log("✅ Index creation complete for Post and Category models.");

    // Optionally, print indexes to verify
    const postIndexes = await mongoose.connection.db
      .collection("posts")
      .indexes();
    console.log(
      "Post indexes:",
      postIndexes.map((i) => i.name)
    );

    const categoryIndexes = await mongoose.connection.db
      .collection("categories")
      .indexes();
    console.log(
      "Category indexes:",
      categoryIndexes.map((i) => i.name)
    );
  } catch (err) {
    console.error("Error creating indexes:", err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

createIndexes();
