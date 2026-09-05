import mongoose from "mongoose";

// The CMS database is shared with the other projects (HireAssist, CoachAssist),
// so every blog read must be scoped or their posts surface on this site.
export const BLOG_PROJECT_ID = process.env.BLOG_PROJECT_ID || "";

/**
 * Scope clause for a project-owned collection (posts, categories, media).
 * Returns {} when unset so a missing env var degrades to the old behaviour
 * rather than emptying the blog.
 */
export function projectFilter() {
  if (!BLOG_PROJECT_ID) {
    console.warn("[blog] BLOG_PROJECT_ID unset — serving posts from every project");
    return {};
  }
  if (!mongoose.Types.ObjectId.isValid(BLOG_PROJECT_ID)) {
    console.error(`[blog] BLOG_PROJECT_ID is not a valid ObjectId: ${BLOG_PROJECT_ID}`);
    return {};
  }
  return { project: new mongoose.Types.ObjectId(BLOG_PROJECT_ID) };
}
