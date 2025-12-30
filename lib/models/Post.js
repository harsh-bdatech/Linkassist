import mongoose from "mongoose";
// Import related models to ensure they're registered for population
import "./Category.js";
import "./User.js";

// Use a different approach to handle the model to avoid hot reloading issues
const modelName = "Post";

// Check if model already exists and use it, otherwise create new
let Post;

const PostSchema = new mongoose.Schema(
  {
    // Basic
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    content: {
      type: String,
      default: "",
    },
    excerpt: {
      type: String,
      default: "",
    },

    // SEO Meta
    metaTitle: {
      type: String,
      default: "",
    },
    metaDescription: {
      type: String,
      default: "",
    },
    // Use Mixed type to bypass Mongoose 9.x array casting bug
    metaKeywords: {
      type: mongoose.Schema.Types.Mixed,
      default: [],
    },
    canonicalUrl: {
      type: String,
      default: "",
    },
    focusKeyword: {
      type: String,
      default: "",
    },

    // OG Tags
    ogTags: {
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      image: { type: String, default: "" },
      url: { type: String, default: "" },
      type: { type: String, default: "article" },
      siteName: { type: String, default: "" },
      locale: { type: String, default: "en_US" },
    },

    // Twitter Cards
    twitterCards: {
      card: { type: String, default: "summary_large_image" },
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      image: { type: String, default: "" },
      site: { type: String, default: "" },
      creator: { type: String, default: "" },
    },

    // Schema Markup (JSON-LD)
    schema: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
    pageType: {
      type: String,
      default: "BlogPosting",
    },

    // Featured Image
    featuredImage: {
      url: { type: String, default: "" },
      alt: { type: String, default: "" },
      title: { type: String, default: "" },
      caption: { type: String, default: "" },
      description: { type: String, default: "" },
    },

    // Taxonomy
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },
    // Use Mixed type to bypass Mongoose 9.x array casting bug
    tags: {
      type: mongoose.Schema.Types.Mixed,
      default: [],
    },

    // Settings
    language: {
      type: String,
      default: "en",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    nofollow: {
      type: Boolean,
      default: true,
    },

    // Publishing
    status: {
      type: String,
      enum: ["draft", "published", "scheduled"],
      default: "draft",
    },
    publishedAt: {
      type: Date,
    },
    scheduledAt: {
      type: Date,
    },

    // Meta
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
PostSchema.index({ status: 1, publishedAt: -1 });
PostSchema.index({ category: 1, status: 1 });
PostSchema.index({ slug: 1, status: 1 });
PostSchema.index({ featured: 1, status: 1 });
PostSchema.index({ views: -1, status: 1 });
PostSchema.index({ tags: 1, status: 1 });

// Use existing model or create new one
try {
  Post = mongoose.model(modelName);
} catch {
  Post = mongoose.model(modelName, PostSchema);
}

export default Post;
