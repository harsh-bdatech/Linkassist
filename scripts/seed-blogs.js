/**
 * Seed script to create sample blog posts and categories
 *
 * Run with: node scripts/seed-blogs.js
 *
 * Make sure to set MONGODB_URI in .env.local before running
 */

import mongoose from "mongoose";
import { config } from "dotenv";

// Load .env.local file
config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ Please define MONGODB_URI in .env.local");
  process.exit(1);
}

// Define Category schema
const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: { type: String, default: "" },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
  },
  { timestamps: true },
);

// Define Post schema
const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    content: { type: String, default: "" },
    excerpt: { type: String, default: "" },
    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    metaKeywords: { type: mongoose.Schema.Types.Mixed, default: [] },
    canonicalUrl: { type: String, default: "" },
    focusKeyword: { type: String, default: "" },
    ogTags: {
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      image: { type: String, default: "" },
      url: { type: String, default: "" },
      type: { type: String, default: "article" },
      siteName: { type: String, default: "" },
      locale: { type: String, default: "en_US" },
    },
    twitterCards: {
      card: { type: String, default: "summary_large_image" },
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      image: { type: String, default: "" },
      site: { type: String, default: "" },
      creator: { type: String, default: "" },
    },
    schema: { type: mongoose.Schema.Types.Mixed, default: null },
    pageType: { type: String, default: "BlogPosting" },
    featuredImage: {
      url: { type: String, default: "" },
      alt: { type: String, default: "" },
      title: { type: String, default: "" },
      caption: { type: String, default: "" },
      description: { type: String, default: "" },
    },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
    tags: { type: mongoose.Schema.Types.Mixed, default: [] },
    language: { type: String, default: "en" },
    featured: { type: Boolean, default: false },
    nofollow: { type: Boolean, default: true },
    status: {
      type: String,
      enum: ["draft", "published", "scheduled"],
      default: "draft",
    },
    publishedAt: { type: Date },
    scheduledAt: { type: Date },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    views: { type: Number, default: 0 },
  },
  { timestamps: true },
);

// Sample categories
const categories = [
  {
    name: "LinkedIn Growth",
    slug: "linkedin-growth",
    description: "Tips and strategies to grow your LinkedIn presence",
    metaTitle: "LinkedIn Growth Tips | LinkAssist",
    metaDescription:
      "Expert LinkedIn growth strategies and tips to expand your network",
  },
  {
    name: "Content Strategy",
    slug: "content-strategy",
    description: "How to create engaging content that converts",
    metaTitle: "Content Strategy Guide | LinkAssist",
    metaDescription:
      "Learn how to create content that resonates with your audience",
  },
  {
    name: "Personal Branding",
    slug: "personal-branding",
    description: "Build a powerful personal brand on LinkedIn",
    metaTitle: "Personal Branding Tips | LinkAssist",
    metaDescription: "Master personal branding to stand out on LinkedIn",
  },
  {
    name: "Networking",
    slug: "networking",
    description: "Master the art of professional networking",
    metaTitle: "Networking Tips | LinkAssist",
    metaDescription: "Professional networking strategies for career growth",
  },
  {
    name: "Career Development",
    slug: "career-development",
    description: "Advance your career with these proven strategies",
    metaTitle: "Career Development | LinkAssist",
    metaDescription: "Career development tips and strategies for professionals",
  },
  {
    name: "Social Selling",
    slug: "social-selling",
    description: "Use LinkedIn for sales and lead generation",
    metaTitle: "Social Selling Guide | LinkAssist",
    metaDescription: "Learn social selling techniques for LinkedIn success",
  },
];

// Sample blog posts
const blogPosts = [
  {
    title: "10 LinkedIn Profile Optimization Tips for 2026",
    slug: "10-linkedin-profile-optimization-tips-2026",
    excerpt:
      "Learn how to optimize your LinkedIn profile to attract more opportunities and connections in 2026.",
    content: `
<h2>Introduction</h2>
<p>Your LinkedIn profile is your digital first impression. In 2026, with over 1 billion users on the platform, standing out requires strategic optimization. Here are 10 proven tips to transform your profile.</p>

<h2>1. Craft a Compelling Headline</h2>
<p>Your headline is prime real estate. Instead of just listing your job title, describe the value you bring. Use keywords your target audience searches for.</p>
<p><strong>Bad:</strong> "Marketing Manager at XYZ Corp"</p>
<p><strong>Good:</strong> "Helping B2B Companies 3X Their Pipeline | Marketing Leader | Growth Strategy"</p>

<h2>2. Use a Professional Photo</h2>
<p>Profiles with photos get 21x more views. Use a high-quality headshot with good lighting, a neutral background, and a genuine smile. Dress appropriately for your industry.</p>

<h2>3. Write an Engaging About Section</h2>
<p>Your About section should tell your story. Start with a hook, explain what you do, showcase your achievements, and end with a clear call-to-action. Use first person and keep it conversational.</p>

<h2>4. Optimize Your Featured Section</h2>
<p>The Featured section is perfect for showcasing your best work. Add case studies, articles, videos, or presentations that demonstrate your expertise.</p>

<h2>5. Get Strategic Recommendations</h2>
<p>Quality recommendations build trust. Ask colleagues, clients, or managers who can speak to specific skills and achievements. Aim for at least 5-10 diverse recommendations.</p>

<h2>6. Use Keywords Throughout</h2>
<p>LinkedIn is a search engine. Include relevant keywords in your headline, about section, and experience descriptions. Research what your target audience searches for.</p>

<h2>7. Showcase Your Skills</h2>
<p>Add up to 50 skills and pin the top 3 most relevant ones. Ask connections for endorsements to boost credibility.</p>

<h2>8. Create a Custom URL</h2>
<p>Customize your LinkedIn URL to make it easy to share. Use your name or a professional variation if your name is taken.</p>

<h2>9. Add Rich Media</h2>
<p>Enhance your experience section with media. Upload presentations, videos, documents, or links to projects you've worked on.</p>

<h2>10. Enable Creator Mode</h2>
<p>If you're creating content, enable Creator Mode to access additional features like LinkedIn Live, newsletters, and featured hashtags.</p>

<h2>Conclusion</h2>
<p>An optimized LinkedIn profile is your 24/7 personal marketer. Implement these tips and watch your visibility, connections, and opportunities grow.</p>
    `,
    metaTitle: "10 LinkedIn Profile Optimization Tips for 2026 | LinkAssist",
    metaDescription:
      "Discover 10 proven LinkedIn profile optimization tips for 2026. Learn how to attract more opportunities and stand out from the crowd.",
    metaKeywords: [
      "LinkedIn optimization",
      "LinkedIn profile tips",
      "LinkedIn 2026",
      "profile optimization",
    ],
    focusKeyword: "LinkedIn profile optimization",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=1200&h=630&fit=crop",
      alt: "LinkedIn profile optimization tips",
      title: "LinkedIn Profile Optimization Guide",
    },
    tags: ["LinkedIn", "Profile Tips", "Career Growth"],
    featured: true,
    views: 1250,
    categorySlug: "linkedin-growth",
  },
  {
    title: "The Ultimate Guide to LinkedIn Content Strategy",
    slug: "ultimate-guide-linkedin-content-strategy",
    excerpt:
      "Master the art of creating viral LinkedIn content with this comprehensive strategy guide.",
    content: `
<h2>Why Content Strategy Matters on LinkedIn</h2>
<p>LinkedIn has become the most powerful platform for professional content. With the right strategy, you can build authority, generate leads, and grow your network exponentially.</p>

<h2>Understanding the LinkedIn Algorithm</h2>
<p>The LinkedIn algorithm rewards:</p>
<ul>
<li>Dwell time (how long people spend on your post)</li>
<li>Early engagement (comments and reactions in the first hour)</li>
<li>Meaningful conversations (comments with more than 5 words)</li>
<li>Native content (content created directly on LinkedIn)</li>
</ul>

<h2>Types of Content That Perform Well</h2>
<h3>1. Personal Stories</h3>
<p>Authentic stories about your career journey, failures, and lessons learned resonate deeply. People connect with vulnerability.</p>

<h3>2. How-To Guides</h3>
<p>Educational content that solves specific problems performs consistently well. Use numbered lists and clear formatting.</p>

<h3>3. Industry Insights</h3>
<p>Share your unique perspective on industry trends. Original analysis sets you apart from others sharing the same news.</p>

<h3>4. Carousel Posts</h3>
<p>Document carousels get incredible engagement. Use them for step-by-step guides, tips, or visual storytelling.</p>

<h2>The Perfect Posting Schedule</h2>
<p>Best times to post on LinkedIn:</p>
<ul>
<li>Tuesday-Thursday: 8-10 AM local time</li>
<li>Wednesday: 12 PM (lunch break engagement)</li>
<li>Sunday evening: 5-6 PM (preparing for the week)</li>
</ul>

<h2>Building Your Content Pillars</h2>
<p>Choose 3-5 content pillars that align with your expertise and audience interests. Rotate between them to maintain variety while staying focused.</p>

<h2>Engagement Strategy</h2>
<p>Content creation is only half the equation. Spend 15-30 minutes daily engaging with others' content. Leave thoughtful comments that add value to the conversation.</p>

<h2>Measuring Success</h2>
<p>Track these metrics:</p>
<ul>
<li>Impressions and reach</li>
<li>Engagement rate (engagements/impressions)</li>
<li>Profile views</li>
<li>Connection requests</li>
<li>Inbound messages</li>
</ul>

<h2>Conclusion</h2>
<p>Consistency beats virality. Show up daily, provide value, and your LinkedIn presence will compound over time.</p>
    `,
    metaTitle: "Ultimate LinkedIn Content Strategy Guide 2026 | LinkAssist",
    metaDescription:
      "Learn how to create a winning LinkedIn content strategy. Discover what works in 2026 and how to grow your audience.",
    metaKeywords: [
      "LinkedIn content strategy",
      "LinkedIn marketing",
      "content creation",
    ],
    focusKeyword: "LinkedIn content strategy",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop",
      alt: "LinkedIn content strategy guide",
      title: "Content Strategy for LinkedIn",
    },
    tags: ["Content Strategy", "LinkedIn Marketing", "Growth"],
    featured: true,
    views: 2100,
    categorySlug: "content-strategy",
  },
  {
    title: "How to Build a Personal Brand That Stands Out",
    slug: "build-personal-brand-stands-out",
    excerpt:
      "Learn the secrets of building a memorable personal brand that attracts opportunities.",
    content: `
<h2>What Is Personal Branding?</h2>
<p>Personal branding is the practice of marketing yourself and your career as a brand. It's how you present yourself to the world and how others perceive you.</p>

<h2>Why Personal Branding Matters</h2>
<p>In today's competitive landscape, a strong personal brand helps you:</p>
<ul>
<li>Stand out from the competition</li>
<li>Attract better opportunities</li>
<li>Command higher rates</li>
<li>Build trust faster</li>
<li>Create a lasting legacy</li>
</ul>

<h2>Define Your Unique Value Proposition</h2>
<p>What makes you different? Identify the intersection of:</p>
<ul>
<li>Your skills and expertise</li>
<li>Your passions and interests</li>
<li>Market demand</li>
</ul>

<h2>Choose Your Niche</h2>
<p>Being known for everything means being known for nothing. Pick a specific niche where you can become the go-to expert.</p>

<h2>Create Consistent Visual Identity</h2>
<p>Use consistent colors, fonts, and imagery across all platforms. This creates instant recognition and professionalism.</p>

<h2>Share Your Story</h2>
<p>People connect with stories, not resumes. Share your journey, including the struggles and lessons learned.</p>

<h2>Build Your Content Engine</h2>
<p>Create content regularly that demonstrates your expertise. Choose platforms that align with your audience.</p>

<h2>Network Intentionally</h2>
<p>Build relationships with people in your industry. Genuine connections amplify your brand better than any marketing.</p>

<h2>Conclusion</h2>
<p>Building a personal brand is a long-term investment. Stay authentic, be consistent, and the results will compound.</p>
    `,
    metaTitle: "How to Build a Personal Brand | Complete Guide | LinkAssist",
    metaDescription:
      "Discover how to build a powerful personal brand that attracts opportunities and helps you stand out.",
    metaKeywords: [
      "personal branding",
      "build personal brand",
      "professional branding",
    ],
    focusKeyword: "personal brand",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1493612276216-ee3925520721?w=1200&h=630&fit=crop",
      alt: "Personal branding guide",
      title: "Build Your Personal Brand",
    },
    tags: ["Personal Branding", "Career", "LinkedIn"],
    featured: false,
    views: 890,
    categorySlug: "personal-branding",
  },
  {
    title: "LinkedIn Networking: 15 Strategies for Success",
    slug: "linkedin-networking-15-strategies-success",
    excerpt:
      "Master professional networking on LinkedIn with these 15 proven strategies.",
    content: `
<h2>The Power of LinkedIn Networking</h2>
<p>LinkedIn isn't just a job board-it's the world's largest professional networking platform. With the right approach, you can build relationships that transform your career.</p>

<h2>1. Personalize Connection Requests</h2>
<p>Never send blank connection requests. Always include a personalized note explaining why you want to connect.</p>

<h2>2. Engage Before Connecting</h2>
<p>Comment on someone's posts a few times before sending a connection request. They'll recognize your name and be more likely to accept.</p>

<h2>3. Join Relevant Groups</h2>
<p>LinkedIn Groups are goldmines for networking. Join groups in your industry and participate actively in discussions.</p>

<h2>4. Attend LinkedIn Events</h2>
<p>LinkedIn Events and Audio Events are perfect for meeting new people. Show up, participate, and follow up with new connections.</p>

<h2>5. Give Before You Ask</h2>
<p>Provide value first. Share helpful resources, make introductions, or offer genuine advice before asking for anything.</p>

<h2>6. Follow Up Consistently</h2>
<p>Connection is just the start. Follow up with new connections and nurture relationships over time.</p>

<h2>7. Use LinkedIn's Features</h2>
<p>Take advantage of features like "Open to Work" for job seekers or "Providing Services" for consultants.</p>

<h2>8. Share Others' Content</h2>
<p>Repost and comment on content from people you want to build relationships with. It puts you on their radar.</p>

<h2>9. Send Voice Messages</h2>
<p>Voice messages stand out in a sea of text. Use them for more personal outreach.</p>

<h2>10. Celebrate Others' Wins</h2>
<p>Congratulate connections on job changes, work anniversaries, and achievements. It shows you're paying attention.</p>

<h2>11. Be Active Daily</h2>
<p>Spend at least 15 minutes daily on LinkedIn. Consistent activity increases your visibility.</p>

<h2>12. Create Valuable Content</h2>
<p>When you create helpful content, your network grows organically as people share and engage.</p>

<h2>13. Ask for Introductions</h2>
<p>If you want to connect with someone, ask a mutual connection for an introduction.</p>

<h2>14. Be Authentic</h2>
<p>People can spot inauthenticity instantly. Be genuine in your interactions.</p>

<h2>15. Play the Long Game</h2>
<p>Great networking relationships take time. Don't rush the process.</p>

<h2>Conclusion</h2>
<p>LinkedIn networking is about building genuine relationships. Focus on adding value, and the opportunities will follow.</p>
    `,
    metaTitle: "15 LinkedIn Networking Strategies for Success | LinkAssist",
    metaDescription:
      "Learn 15 proven LinkedIn networking strategies to build powerful professional relationships and grow your career.",
    metaKeywords: [
      "LinkedIn networking",
      "professional networking",
      "networking strategies",
    ],
    focusKeyword: "LinkedIn networking",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200&h=630&fit=crop",
      alt: "LinkedIn networking strategies",
      title: "Master LinkedIn Networking",
    },
    tags: ["Networking", "LinkedIn", "Career Growth"],
    featured: true,
    views: 1560,
    categorySlug: "networking",
  },
  {
    title: "How to Write LinkedIn Posts That Go Viral",
    slug: "write-linkedin-posts-go-viral",
    excerpt:
      "Discover the secrets behind viral LinkedIn posts and how you can create them.",
    content: `
<h2>What Makes Content Go Viral?</h2>
<p>Viral content triggers emotional responses. The most shared posts evoke surprise, inspiration, or strong opinions.</p>

<h2>The Anatomy of a Viral Post</h2>
<h3>The Hook (First 2-3 Lines)</h3>
<p>You have 2 seconds to grab attention. Start with something unexpected, controversial, or deeply relatable.</p>

<h3>The Body</h3>
<p>Use short sentences and paragraphs. Add white space. Make it easy to read on mobile.</p>

<h3>The Call to Action</h3>
<p>End with a question or invitation to comment. Engagement in the first hour is crucial.</p>

<h2>Viral Post Formats</h2>
<h3>1. The Contrarian Take</h3>
<p>Challenge conventional wisdom. "Unpopular opinion: [controversial stance]"</p>

<h3>2. The Personal Story</h3>
<p>Share a vulnerable moment from your career. Stories create emotional connections.</p>

<h3>3. The Listicle</h3>
<p>Numbered lists are easy to consume and share. "10 things I wish I knew earlier..."</p>

<h3>4. The Before/After</h3>
<p>Show transformation. Compare where you were vs. where you are now.</p>

<h2>Timing Your Posts</h2>
<p>Post when your audience is active. Generally, weekday mornings (8-10 AM) work best. Test different times for your specific audience.</p>

<h2>Engage Immediately</h2>
<p>Reply to every comment in the first hour. The algorithm rewards active conversations.</p>

<h2>Use Hashtags Strategically</h2>
<p>Use 3-5 relevant hashtags. Mix popular ones with niche-specific tags.</p>

<h2>Conclusion</h2>
<p>Virality isn't luck-it's strategy. Test, learn, and iterate on what works for your audience.</p>
    `,
    metaTitle:
      "How to Write Viral LinkedIn Posts | Tips & Examples | LinkAssist",
    metaDescription:
      "Learn the secrets behind viral LinkedIn posts. Discover proven formats, timing strategies, and engagement tips.",
    metaKeywords: [
      "viral LinkedIn posts",
      "LinkedIn content",
      "social media marketing",
    ],
    focusKeyword: "viral LinkedIn posts",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&h=630&fit=crop",
      alt: "How to write viral LinkedIn posts",
      title: "Create Viral LinkedIn Content",
    },
    tags: ["Content Creation", "LinkedIn Tips", "Viral Content"],
    featured: false,
    views: 2450,
    categorySlug: "content-strategy",
  },
  {
    title: "Social Selling on LinkedIn: Complete Guide for 2026",
    slug: "social-selling-linkedin-complete-guide-2026",
    excerpt:
      "Learn how to use LinkedIn for social selling and generate leads consistently.",
    content: `
<h2>What Is Social Selling?</h2>
<p>Social selling is the art of using social networks to find, connect with, engage, and nurture sales prospects. It's relationship-first selling.</p>

<h2>Why LinkedIn for Social Selling?</h2>
<p>LinkedIn is where B2B decisions happen:</p>
<ul>
<li>80% of B2B leads come from LinkedIn</li>
<li>Decision makers spend 6+ hours weekly on LinkedIn</li>
<li>44% of LinkedIn users earn over $75,000 annually</li>
</ul>

<h2>Build Your Social Selling Profile</h2>
<p>Your profile is your landing page. Optimize it for your ideal customer, not recruiters. Focus on how you help clients succeed.</p>

<h2>Define Your Ideal Customer Profile</h2>
<p>Know exactly who you're targeting:</p>
<ul>
<li>Job titles and roles</li>
<li>Industry and company size</li>
<li>Pain points and challenges</li>
<li>Goals and aspirations</li>
</ul>

<h2>Content That Attracts Buyers</h2>
<p>Create content that addresses your prospects' challenges. Share case studies, industry insights, and practical tips.</p>

<h2>The Warm Outreach Framework</h2>
<ol>
<li>Engage with their content first</li>
<li>Send a personalized connection request</li>
<li>Provide value in your first message</li>
<li>Ask a relevant question</li>
<li>Offer a low-commitment next step</li>
</ol>

<h2>Use LinkedIn Sales Navigator</h2>
<p>Sales Navigator is worth the investment. Use advanced filters to find ideal prospects and save leads for tracking.</p>

<h2>Measuring Social Selling Success</h2>
<p>Track your LinkedIn Social Selling Index (SSI) and these KPIs:</p>
<ul>
<li>Connection acceptance rate</li>
<li>Response rate to outreach</li>
<li>Meetings booked</li>
<li>Pipeline generated</li>
</ul>

<h2>Conclusion</h2>
<p>Social selling is a long game. Build relationships first, and sales will follow naturally.</p>
    `,
    metaTitle: "Social Selling on LinkedIn: Complete 2026 Guide | LinkAssist",
    metaDescription:
      "Master social selling on LinkedIn with this complete guide. Learn strategies to generate leads and close deals.",
    metaKeywords: [
      "social selling",
      "LinkedIn sales",
      "B2B marketing",
      "lead generation",
    ],
    focusKeyword: "social selling LinkedIn",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1552581234-26160f608093?w=1200&h=630&fit=crop",
      alt: "Social selling on LinkedIn guide",
      title: "LinkedIn Social Selling",
    },
    tags: ["Social Selling", "Sales", "Lead Generation"],
    featured: true,
    views: 1890,
    categorySlug: "social-selling",
  },
  {
    title: "LinkedIn Career Tips: Land Your Dream Job in 2026",
    slug: "linkedin-career-tips-dream-job-2026",
    excerpt:
      "Use LinkedIn strategically to find and land your dream job with these proven tips.",
    content: `
<h2>LinkedIn for Job Seekers</h2>
<p>LinkedIn has transformed how professionals find jobs. With 8 people hired every minute on the platform, it's essential for job seekers.</p>

<h2>Optimize for Recruiters</h2>
<p>87% of recruiters use LinkedIn to find candidates. Make sure your profile is recruiter-ready:</p>
<ul>
<li>Use keywords from job descriptions</li>
<li>Turn on "Open to Work" (visible to recruiters only)</li>
<li>Keep your status as "actively looking"</li>
</ul>

<h2>Build Your Target Company List</h2>
<p>Follow companies you want to work for. Engage with their content and connect with employees.</p>

<h2>Network Your Way In</h2>
<p>70% of jobs are never publicly posted. Your network is your best job search tool. Reach out to people at target companies for informational interviews.</p>

<h2>Create Job-Seeker Content</h2>
<p>Share content about your expertise and job search journey. Posts about your search can attract recruiters and hiring managers.</p>

<h2>Apply Strategically</h2>
<p>Don't just click "Easy Apply." Research the company, tailor your application, and reach out to the hiring manager directly.</p>

<h2>Prepare for LinkedIn Interviews</h2>
<p>Many initial interviews happen on LinkedIn. Keep your messaging professional and be ready to jump on video calls.</p>

<h2>Leverage LinkedIn Learning</h2>
<p>Add relevant certifications to your profile. LinkedIn Learning courses show on your profile and demonstrate continuous learning.</p>

<h2>Ask for Referrals</h2>
<p>Employee referrals are the #1 source of hires. Don't be afraid to ask your network for introductions.</p>

<h2>Conclusion</h2>
<p>Job searching on LinkedIn requires strategy. Combine profile optimization, networking, and content creation for best results.</p>
    `,
    metaTitle: "LinkedIn Career Tips: Land Your Dream Job | LinkAssist",
    metaDescription:
      "Learn how to use LinkedIn to find and land your dream job. Career tips and strategies for 2026.",
    metaKeywords: ["LinkedIn job search", "career tips", "find a job LinkedIn"],
    focusKeyword: "LinkedIn career tips",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=630&fit=crop",
      alt: "LinkedIn career tips",
      title: "Land Your Dream Job on LinkedIn",
    },
    tags: ["Career", "Job Search", "LinkedIn Tips"],
    featured: false,
    views: 1120,
    categorySlug: "career-development",
  },
  {
    title: "How to Use LinkedIn Analytics to Grow Your Audience",
    slug: "linkedin-analytics-grow-audience",
    excerpt:
      "Master LinkedIn Analytics to understand what works and grow your audience faster.",
    content: `
<h2>Why Analytics Matter</h2>
<p>What gets measured gets improved. LinkedIn Analytics help you understand your audience and optimize your content strategy.</p>

<h2>Accessing Your Analytics</h2>
<p>Find your analytics in the LinkedIn app or desktop version. Click on "Analytics" in your profile or post section.</p>

<h2>Key Metrics to Track</h2>
<h3>Impressions</h3>
<p>How many times your content appeared in feeds. High impressions mean your content is being distributed.</p>

<h3>Engagement Rate</h3>
<p>Calculate: (likes + comments + shares) / impressions × 100. Aim for 2-5% engagement rate.</p>

<h3>Profile Views</h3>
<p>Track weekly profile views. Spikes often correlate with popular posts or active networking.</p>

<h3>Search Appearances</h3>
<p>How often you appear in LinkedIn searches. Optimize your keywords if this is low.</p>

<h2>Understanding Your Audience</h2>
<p>Analytics reveal:</p>
<ul>
<li>Job functions of your followers</li>
<li>Seniority levels</li>
<li>Industries represented</li>
<li>Geographic locations</li>
</ul>

<h2>Content Performance Analysis</h2>
<p>Review your top-performing posts. Look for patterns in:</p>
<ul>
<li>Topic and format</li>
<li>Posting time</li>
<li>Length and structure</li>
<li>Hook style</li>
</ul>

<h2>Using Data to Improve</h2>
<p>Create more of what works. Double down on successful formats and topics. Test new ideas and track results.</p>

<h2>Third-Party Analytics Tools</h2>
<p>Tools like Shield, Taplio, and AuthoredUp provide deeper insights than native LinkedIn analytics.</p>

<h2>Conclusion</h2>
<p>Data-driven content creation outperforms guesswork. Check your analytics weekly and adjust your strategy accordingly.</p>
    `,
    metaTitle: "LinkedIn Analytics Guide: Grow Your Audience | LinkAssist",
    metaDescription:
      "Learn how to use LinkedIn Analytics to understand your audience and grow faster. Complete analytics guide.",
    metaKeywords: ["LinkedIn analytics", "audience growth", "LinkedIn metrics"],
    focusKeyword: "LinkedIn Analytics",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=630&fit=crop",
      alt: "LinkedIn analytics dashboard",
      title: "Master LinkedIn Analytics",
    },
    tags: ["Analytics", "Growth", "Data"],
    featured: false,
    views: 780,
    categorySlug: "linkedin-growth",
  },
  {
    title: "LinkedIn Hashtag Strategy: What Works in 2026",
    slug: "linkedin-hashtag-strategy-2026",
    excerpt:
      "Learn how to use hashtags effectively on LinkedIn to increase your content reach.",
    content: `
<h2>Do Hashtags Still Work on LinkedIn?</h2>
<p>Yes! Hashtags help categorize your content and increase discoverability. But strategy matters more than ever in 2026.</p>

<h2>How LinkedIn Hashtags Work</h2>
<p>When you add hashtags, your post can appear in the hashtag feed for users who follow those tags. It's additional distribution beyond your network.</p>

<h2>How Many Hashtags to Use</h2>
<p>The sweet spot is 3-5 hashtags per post. More than 5 can look spammy and may reduce engagement.</p>

<h2>Types of Hashtags</h2>
<h3>Broad Hashtags (1M+ followers)</h3>
<p>Examples: #Leadership #Marketing #Career. High competition but massive potential reach.</p>

<h3>Niche Hashtags (10K-100K followers)</h3>
<p>Examples: #ContentMarketing #PersonalBranding. Better for standing out in a specific community.</p>

<h3>Branded Hashtags</h3>
<p>Create your own hashtag for campaigns or content series. Build community around your brand.</p>

<h2>Hashtag Research</h2>
<p>Search hashtags to see follower counts and recent content. Follow relevant hashtags to stay updated on trends.</p>

<h2>Hashtag Placement</h2>
<p>Place hashtags at the end of your post or in the comments. Avoid cluttering your main message.</p>

<h2>Track Hashtag Performance</h2>
<p>Monitor which hashtags drive the most engagement. Test different combinations to find what works.</p>

<h2>Common Hashtag Mistakes</h2>
<ul>
<li>Using too many hashtags</li>
<li>Only using broad hashtags</li>
<li>Using irrelevant hashtags for reach</li>
<li>Not following your own hashtags</li>
</ul>

<h2>Conclusion</h2>
<p>Hashtags are one tool in your LinkedIn toolkit. Use them strategically to complement great content, not replace it.</p>
    `,
    metaTitle:
      "LinkedIn Hashtag Strategy for 2026 | Complete Guide | LinkAssist",
    metaDescription:
      "Master LinkedIn hashtags with this complete strategy guide. Learn what works in 2026 to increase reach.",
    metaKeywords: ["LinkedIn hashtags", "hashtag strategy", "LinkedIn reach"],
    focusKeyword: "LinkedIn hashtag strategy",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=630&fit=crop",
      alt: "LinkedIn hashtag strategy",
      title: "LinkedIn Hashtag Guide",
    },
    tags: ["Hashtags", "LinkedIn Tips", "Content Strategy"],
    featured: false,
    views: 650,
    categorySlug: "content-strategy",
  },
  {
    title: "Building Thought Leadership on LinkedIn",
    slug: "building-thought-leadership-linkedin",
    excerpt:
      "Position yourself as a thought leader in your industry with these LinkedIn strategies.",
    content: `
<h2>What Is Thought Leadership?</h2>
<p>Thought leadership is being recognized as an authority in your field. It's about sharing original ideas that shape how others think about your industry.</p>

<h2>Why Become a Thought Leader?</h2>
<ul>
<li>Attract premium opportunities</li>
<li>Command higher rates</li>
<li>Build a valuable network</li>
<li>Create lasting impact</li>
<li>Open doors to speaking and writing</li>
</ul>

<h2>Find Your Thought Leadership Angle</h2>
<p>What unique perspective can you offer? Consider:</p>
<ul>
<li>Your unusual career path</li>
<li>Contrarian views you hold</li>
<li>Predictions for your industry</li>
<li>Original frameworks you've developed</li>
</ul>

<h2>Create Original Content</h2>
<p>Thought leaders don't just share others' ideas-they create their own. Develop original frameworks, share unique insights, and challenge conventional thinking.</p>

<h2>Consistency Is Key</h2>
<p>Post regularly about your area of expertise. One viral post won't make you a thought leader-sustained presence does.</p>

<h2>Engage With Your Community</h2>
<p>Respond to comments, engage with others' content, and participate in industry discussions. Thought leadership is a two-way conversation.</p>

<h2>Amplify Through Multiple Channels</h2>
<p>LinkedIn posts, articles, newsletters, podcasts, speaking engagements-use multiple formats to share your ideas.</p>

<h2>Build Social Proof</h2>
<p>Collect testimonials, showcase media mentions, and highlight speaking engagements. Social proof reinforces your authority.</p>

<h2>Collaborate With Other Leaders</h2>
<p>Partner with other thought leaders through joint content, podcasts, or events. Association builds credibility.</p>

<h2>Conclusion</h2>
<p>Thought leadership takes time but compounds over years. Start sharing your ideas today, and your authority will grow.</p>
    `,
    metaTitle: "Building Thought Leadership on LinkedIn | Guide | LinkAssist",
    metaDescription:
      "Learn how to establish yourself as a thought leader on LinkedIn. Strategies for building authority in your industry.",
    metaKeywords: [
      "thought leadership",
      "LinkedIn authority",
      "industry expert",
    ],
    focusKeyword: "thought leadership LinkedIn",
    featuredImage: {
      url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&h=630&fit=crop",
      alt: "Thought leadership on LinkedIn",
      title: "Become a Thought Leader",
    },
    tags: ["Thought Leadership", "Personal Branding", "Authority"],
    featured: true,
    views: 1340,
    categorySlug: "personal-branding",
  },
];

async function seed() {
  try {
    console.log("🔄 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Get or create models
    const Category =
      mongoose.models.Category || mongoose.model("Category", CategorySchema);
    const Post = mongoose.models.Post || mongoose.model("Post", PostSchema);

    // Seed categories
    console.log("\n📁 Seeding categories...");
    const categoryMap = {};

    for (const cat of categories) {
      const existingCategory = await Category.findOne({ slug: cat.slug });
      if (existingCategory) {
        console.log(`   ⏭️  Category "${cat.name}" already exists`);
        categoryMap[cat.slug] = existingCategory._id;
      } else {
        const newCategory = await Category.create(cat);
        console.log(`   ✅ Created category: ${cat.name}`);
        categoryMap[cat.slug] = newCategory._id;
      }
    }

    // Seed blog posts
    console.log("\n📝 Seeding blog posts...");
    let createdCount = 0;
    let skippedCount = 0;

    for (const post of blogPosts) {
      const existingPost = await Post.findOne({ slug: post.slug });
      if (existingPost) {
        console.log(`   ⏭️  Post "${post.title}" already exists`);
        skippedCount++;
        continue;
      }

      // Create post with category reference
      const { categorySlug, ...postData } = post;
      const newPost = await Post.create({
        ...postData,
        category: categoryMap[categorySlug],
        status: "published",
        publishedAt: new Date(
          Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
        ), // Random date in last 30 days
      });
      console.log(`   ✅ Created post: ${post.title}`);
      createdCount++;
    }

    console.log("\n" + "=".repeat(50));
    console.log("📊 Seed Summary:");
    console.log(`   Categories: ${categories.length}`);
    console.log(`   Posts created: ${createdCount}`);
    console.log(`   Posts skipped (already exist): ${skippedCount}`);
    console.log("=".repeat(50));
    console.log("\n✅ Seeding completed successfully!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();
