/**
 * Quick script to verify blog posts in the database
 * Run with: node scripts/verify-blogs.js
 */

import mongoose from "mongoose";
import { config } from "dotenv";

config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;

// Define schemas
const CategorySchema = new mongoose.Schema({ name: String, slug: String });
const PostSchema = new mongoose.Schema({
  title: String,
  slug: String,
  status: String,
  views: Number,
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  publishedAt: Date,
});

async function verify() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB\n");

    const Category =
      mongoose.models.Category || mongoose.model("Category", CategorySchema);
    const Post = mongoose.models.Post || mongoose.model("Post", PostSchema);

    // Count categories
    const categoryCount = await Category.countDocuments();
    console.log(`📁 Categories: ${categoryCount}`);

    const categories = await Category.find().lean();
    categories.forEach((c) => console.log(`   - ${c.name} (${c.slug})`));

    // Count posts
    const totalPosts = await Post.countDocuments();
    const publishedPosts = await Post.countDocuments({ status: "published" });

    console.log(`\n📝 Posts: ${totalPosts} total, ${publishedPosts} published`);

    // Top posts by views
    console.log("\n🏆 Top 5 Posts by Views:");
    const topPosts = await Post.find({ status: "published" })
      .populate("category", "name")
      .sort({ views: -1 })
      .limit(5)
      .lean();

    topPosts.forEach((p, i) => {
      console.log(`   ${i + 1}. ${p.title}`);
      console.log(
        `      Views: ${p.views} | Category: ${p.category?.name || "None"}`
      );
    });

    // Recent posts
    console.log("\n📅 Recent Posts:");
    const recentPosts = await Post.find({ status: "published" })
      .sort({ publishedAt: -1 })
      .limit(3)
      .lean();

    recentPosts.forEach((p) => {
      console.log(
        `   - ${p.title} (${new Date(p.publishedAt).toLocaleDateString()})`
      );
    });

    console.log("\n✅ Verification complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

verify();
