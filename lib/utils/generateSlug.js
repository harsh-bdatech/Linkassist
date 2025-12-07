import slugify from "slugify";

/**
 * Generate a URL-friendly slug from a string
 * @param {string} text - The text to convert to a slug
 * @returns {string} - URL-friendly slug
 */
export function generateSlug(text) {
  if (!text) return "";
  
  return slugify(text, {
    lower: true,      // Convert to lowercase
    strict: true,     // Strip special characters
    trim: true,       // Trim whitespace
  });
}

/**
 * Generate a unique slug by checking existing slugs
 * @param {string} text - The text to convert
 * @param {string[]} existingSlugs - Array of existing slugs to avoid
 * @returns {string} - Unique slug
 */
export function generateUniqueSlug(text, existingSlugs = []) {
  let slug = generateSlug(text);
  let counter = 1;
  let finalSlug = slug;
  
  while (existingSlugs.includes(finalSlug)) {
    finalSlug = `${slug}-${counter}`;
    counter++;
  }
  
  return finalSlug;
}
