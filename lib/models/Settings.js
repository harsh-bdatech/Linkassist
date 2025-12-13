import mongoose from "mongoose";

const SettingsSchema = new mongoose.Schema(
  {
    // Branding
    favicon: {
      type: String, // S3 URL
      default: "",
    },
    logo: {
      type: String, // S3 URL
      default: "",
    },
    siteName: {
      type: String,
      default: "LinkAssist",
    },

    // Title Format
    titleSeparator: {
      type: String,
      default: "|",
    },
    titleFormat: {
      type: String,
      default: "PageTitle | SiteName",
    },

    // Code Injection
    analyticsCode: {
      type: String, // GA script
      default: "",
    },
    searchConsoleCode: {
      type: String, // Verification
      default: "",
    },
    customHeadCode: {
      type: String,
      default: "",
    },
    customBodyCode: {
      type: String,
      default: "",
    },

    // SEO Files
    robotsTxt: {
      type: String,
      default: `User-agent: *
Allow: /

Sitemap: https://linkassist.in/sitemap.xml`,
    },

    // Default Meta
    defaultMetaDescription: {
      type: String,
      default: "",
    },
    defaultOgImage: {
      type: String,
      default: "",
    },

    // Sitemap Settings
    sitemapIncludePosts: {
      type: Boolean,
      default: true,
    },
    sitemapIncludeCategories: {
      type: Boolean,
      default: true,
    },
    sitemapIncludePages: {
      type: Boolean,
      default: true,
    },
    sitemapChangefreq: {
      type: String,
      default: "weekly",
    },
    sitemapPriority: {
      type: String,
      default: "0.8",
    },
    customSitemapUrls: {
      type: String,
      default: "",
    },

    // Blog Settings
    trendingThreshold: {
      type: Number,
      default: 500,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Settings ||
  mongoose.model("Settings", SettingsSchema);
