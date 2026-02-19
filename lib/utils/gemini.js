import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);

/**
 * Generate content using Gemini Flash
 * @param {string} prompt - The prompt to send
 * @param {object} options - Model options
 * @returns {Promise<string>}
 */
export async function generateWithGemini(prompt, options = {}) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
      ...options,
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("AI generation failed. Please try again.");
  }
}

/**
 * Generate LinkedIn post hooks
 * @param {string} topic - Post topic
 * @param {number} count - Number of hooks to generate
 * @returns {Promise<string[]>}
 */
export async function generateLinkedInHooks(topic, count = 5) {
  const prompt = `You are a LinkedIn content expert specializing in viral hooks. Generate ${count} attention-grabbing LinkedIn post hooks about: "${topic}"

Requirements:
- Each hook should be 1-2 sentences max (under 150 characters ideal)
- Make them curiosity-driven and scroll-stopping
- Use proven LinkedIn patterns:
  • Numbers/stats ("I spent 10 years...")
  • Questions ("What if everything you knew about X was wrong?")
  • Bold statements ("Stop doing X. Here's why.")
  • Story teasers ("I almost quit my job yesterday...")
  • Controversial takes ("Unpopular opinion: X is dead")
- Vary the styles across all ${count} hooks
- No generic fluff, be specific and direct
- Don't use emojis

Format: Return ONLY a valid JSON array of strings, nothing else.
Example: ["Hook 1 here", "Hook 2 here", "Hook 3 here"]`;

  const response = await generateWithGemini(prompt);

  try {
    // Clean response and parse JSON
    const cleaned = response.trim().replace(/```json\n?|\n?```/g, "");
    return JSON.parse(cleaned);
  } catch {
    // Fallback: split by newlines if JSON parsing fails
    return response
      .split("\n")
      .filter(
        (line) => line.trim() && !line.startsWith("[") && !line.startsWith("]"),
      )
      .map((line) =>
        line.replace(/^["'\d\.\-\*]+\s*/, "").replace(/["',]+$/, ""),
      )
      .slice(0, count);
  }
}

/**
 * Generate LinkedIn headlines
 * @param {string} jobTitle - Current/desired job title
 * @param {string} industry - Industry/niche
 * @param {string} targetAudience - Who they want to attract
 * @returns {Promise<string[]>}
 */
export async function generateLinkedInHeadlines(
  jobTitle,
  industry,
  targetAudience,
) {
  const prompt = `You are a LinkedIn optimization expert. Create 5 compelling LinkedIn profile headlines.

Context:
- Job Title: ${jobTitle}
- Industry: ${industry}
- Target Audience: ${targetAudience || "professionals in my field"}

Requirements:
- Maximum 120 characters each (LinkedIn's limit)
- Include clear value proposition
- Mention specific niche/specialty
- Use power words that attract attention
- Avoid buzzwords like "guru", "ninja", "rockstar"
- Make it searchable (include relevant keywords)
- Show what makes them unique

Format: Return ONLY a valid JSON array of 5 headline strings, nothing else.
Example: ["Headline 1", "Headline 2", "Headline 3", "Headline 4", "Headline 5"]`;

  const response = await generateWithGemini(prompt);

  try {
    const cleaned = response.trim().replace(/```json\n?|\n?```/g, "");
    return JSON.parse(cleaned);
  } catch {
    return response
      .split("\n")
      .filter(
        (line) => line.trim() && !line.startsWith("[") && !line.startsWith("]"),
      )
      .map((line) =>
        line.replace(/^["'\d\.\-\*]+\s*/, "").replace(/["',]+$/, ""),
      )
      .slice(0, 5);
  }
}

/**
 * Format LinkedIn post for better readability
 * @param {string} rawText - Raw post text
 * @returns {{formatted: string, stats: {characters: number, words: number, readTime: string}}}
 */
export function formatLinkedInPost(rawText) {
  let formatted = rawText.trim();

  // Step 1: Normalize line breaks
  formatted = formatted.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  // Step 2: Add breathing room - double line breaks after sentences that end paragraphs
  formatted = formatted.replace(/([.!?])\s*\n/g, "$1\n\n");

  // Step 3: Format lists - convert numbered lists and dashes to bullet points
  formatted = formatted.replace(/^\s*(\d+)[.)]\s+/gm, "• ");
  formatted = formatted.replace(/^\s*[-–-]\s+/gm, "• ");

  // Step 4: Ensure consistent bullet point spacing
  formatted = formatted.replace(/•\s*/g, "• ");

  // Step 5: Add line break before bullet lists if not present
  formatted = formatted.replace(/([^\n])\n(• )/g, "$1\n\n$2");

  // Step 6: Remove excessive line breaks (more than 2)
  formatted = formatted.replace(/\n{3,}/g, "\n\n");

  // Step 7: Trim each line
  formatted = formatted
    .split("\n")
    .map((line) => line.trim())
    .join("\n");

  // Calculate stats
  const characters = formatted.length;
  const words = formatted.split(/\s+/).filter((w) => w.length > 0).length;
  const readTime = Math.ceil(words / 200); // Average reading speed

  return {
    formatted: formatted.trim(),
    stats: {
      characters,
      words,
      readTime: readTime < 1 ? "< 1 min" : `${readTime} min`,
    },
  };
}

/**
 * Analyze LinkedIn profile and provide optimization suggestions
 * @param {object} profile - Profile data
 * @returns {Promise<object>}
 */
export async function analyzeLinkedInProfile(profile) {
  const { headline, about, experience, goal, targetIndustry, targetRole } =
    profile;

  const goalDescriptions = {
    job_seeker: "looking for new job opportunities",
    freelancer: "attracting clients as a freelancer/consultant",
    thought_leader: "building thought leadership and personal brand",
    entrepreneur: "growing their business and finding partners/customers",
  };

  const prompt = `You are a LinkedIn profile optimization expert. Analyze this profile and provide detailed feedback.

PROFILE:
Headline: ${headline || "Not provided"}
About Section: ${about || "Not provided"}
${experience ? `Recent Experience: ${experience}` : ""}

CONTEXT:
Goal: ${goalDescriptions[goal] || goal}
Target Industry: ${targetIndustry}
${targetRole ? `Target Role: ${targetRole}` : ""}

Analyze the profile and return a JSON object with this EXACT structure:
{
  "overallScore": <number 0-100>,
  "sections": {
    "headline": {
      "score": <number 0-100>,
      "issues": ["issue 1", "issue 2"],
      "suggestions": ["suggestion 1", "suggestion 2"]
    },
    "about": {
      "score": <number 0-100>,
      "issues": ["issue 1", "issue 2"],
      "suggestions": ["suggestion 1", "suggestion 2"]
    }${
      experience
        ? `,
    "experience": {
      "score": <number 0-100>,
      "issues": ["issue 1"],
      "suggestions": ["suggestion 1"]
    }`
        : ""
    }
  },
  "keywords": {
    "missing": ["keyword1", "keyword2", "keyword3"],
    "weak": ["keyword4"],
    "strong": ["keyword5", "keyword6"]
  },
  "quickWins": ["Quick actionable fix 1", "Quick actionable fix 2", "Quick actionable fix 3"],
  "topPriority": "The single most important thing to fix first"
}

Scoring guidelines:
- 90-100: Exceptional, highly optimized
- 70-89: Good, minor improvements needed
- 50-69: Average, noticeable gaps
- 30-49: Below average, significant issues
- 0-29: Needs complete overhaul

Be specific and actionable in your suggestions. Focus on:
1. Keyword optimization for the target industry
2. Clear value proposition
3. Compelling storytelling
4. Call-to-action effectiveness
5. Searchability and discoverability

Return ONLY valid JSON, no markdown or explanation.`;

  const response = await generateWithGemini(prompt);

  try {
    const cleaned = response.trim().replace(/```json\n?|\n?```/g, "");
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Failed to parse profile analysis:", error);
    throw new Error("Failed to analyze profile. Please try again.");
  }
}

/**
 * Generate LinkedIn summary/about section variations
 * @param {object} data - User input data
 * @returns {Promise<object>}
 */
export async function generateLinkedInSummary(data) {
  const {
    currentRole,
    company,
    achievements,
    careerGoal,
    uniqueValue,
    targetAudience,
    tone,
    includeCallToAction,
  } = data;

  const toneDescriptions = {
    professional:
      "Professional & Polished - formal, achievement-focused, industry keywords",
    conversational:
      "Conversational & Authentic - first-person, relatable, human connection",
    bold: "Bold & Story-Driven - compelling hook, journey narrative, memorable ending",
  };

  const prompt = `You are a LinkedIn copywriting expert. Create 3 compelling LinkedIn "About" section variations.

BACKGROUND:
Current Role: ${currentRole}${company ? ` at ${company}` : ""}
Key Achievements:
${achievements.map((a, i) => `${i + 1}. ${a}`).join("\n")}

POSITIONING:
Career Goal: ${careerGoal}
Unique Value: ${uniqueValue}
Target Audience: ${targetAudience}
Preferred Tone: ${toneDescriptions[tone] || tone}

REQUIREMENTS:
- Each variation should be 150-250 words
- Stay under 2000 characters (LinkedIn limit)
- ${includeCallToAction ? "Include a clear call-to-action at the end" : "End with impact, no explicit CTA"}
- Use line breaks for readability
- No emojis unless specifically relevant
- Make each variation distinctly different in approach

Generate 3 variations:
1. PROFESSIONAL: Traditional structure, achievement-focused, keyword-rich
2. CONVERSATIONAL: First-person storytelling, relatable, builds connection
3. STORY-DRIVEN: Opens with a hook, journey narrative, memorable ending

Return as JSON:
{
  "variations": [
    {
      "style": "Professional",
      "text": "The full about section text here...",
      "bestFor": "When this style works best",
      "characterCount": <number>
    },
    {
      "style": "Conversational",
      "text": "...",
      "bestFor": "...",
      "characterCount": <number>
    },
    {
      "style": "Story-Driven",
      "text": "...",
      "bestFor": "...",
      "characterCount": <number>
    }
  ]
}

Return ONLY valid JSON, no markdown or explanation.`;

  const response = await generateWithGemini(prompt);

  try {
    const cleaned = response.trim().replace(/```json\n?|\n?```/g, "");
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Failed to parse summary generation:", error);
    throw new Error("Failed to generate summaries. Please try again.");
  }
}

/**
 * Analyze a LinkedIn post for optimization suggestions (no AI needed)
 * @param {string} text - Post text
 * @returns {object}
 */
export function analyzeLinkedInPost(text) {
  const lines = text.split("\n");
  const firstLine = lines[0] || "";
  const hashtagMatches = text.match(/#\w+/g) || [];
  const emojiMatches = text.match(/[\u{1F300}-\u{1F9FF}]/gu) || [];
  const words = text.split(/\s+/).filter((w) => w.length > 0);

  const suggestions = [];
  let score = 100;

  // Character count check
  if (text.length < 100) {
    suggestions.push({
      type: "warning",
      message:
        "Post is very short. Aim for at least 150 characters for better engagement.",
    });
    score -= 15;
  } else if (text.length > 3000) {
    suggestions.push({
      type: "error",
      message: "Post exceeds LinkedIn's 3000 character limit.",
    });
    score -= 30;
  }

  // Hook check
  if (firstLine.length > 150) {
    suggestions.push({
      type: "warning",
      message:
        "First line is too long. Keep hooks under 150 characters for mobile visibility.",
    });
    score -= 10;
  } else if (firstLine.length < 20 && text.length > 100) {
    suggestions.push({
      type: "tip",
      message: "Consider a stronger opening hook to grab attention.",
    });
    score -= 5;
  }

  // Line breaks check
  if (text.length > 200 && lines.length < 3) {
    suggestions.push({
      type: "warning",
      message:
        "Add line breaks to improve readability. Walls of text get skipped.",
    });
    score -= 15;
  }

  // Hashtag check
  if (hashtagMatches.length === 0 && text.length > 100) {
    suggestions.push({
      type: "tip",
      message: "Add 2-5 relevant hashtags to increase discoverability.",
    });
    score -= 5;
  } else if (hashtagMatches.length > 5) {
    suggestions.push({
      type: "warning",
      message: "Too many hashtags. Stick to 3-5 for best results.",
    });
    score -= 10;
  }

  // Engagement triggers
  const hasQuestion = /\?/.test(text);
  const hasCTA = /comment|share|follow|connect|dm|message|thoughts\?/i.test(
    text,
  );

  if (!hasQuestion && !hasCTA && text.length > 200) {
    suggestions.push({
      type: "tip",
      message:
        "Consider adding a question or call-to-action to boost engagement.",
    });
    score -= 5;
  }

  // Calculate visible lines before "see more"
  const visibleText = lines.slice(0, 3).join("\n");
  const truncated = lines.length > 3 || visibleText.length > 210;

  return {
    characterCount: text.length,
    wordCount: words.length,
    lineCount: lines.length,
    hashtagCount: hashtagMatches.length,
    hashtags: hashtagMatches,
    emojiCount: emojiMatches.length,
    readTime: Math.ceil(words.length / 200) || 1,
    visibleLines: lines.slice(0, 3),
    truncated,
    score: Math.max(0, Math.min(100, score)),
    suggestions,
    hasHook: firstLine.length >= 20 && firstLine.length <= 150,
    hasQuestion,
    hasCTA,
  };
}
