
// The one label for the trial button, wherever it appears. The trial is Chargebee card-on-file,
// so it is a "7-day free trial" - never "no card needed" (see CLAUDE.md).
export const TRIAL_CTA = "Start your 7-day free trial";

export const HERO = {
  badge: "Your LinkedIn Team. Inside One Assistant.",
  headline: "Turn LinkedIn into your most",
  headlineAccent: "profitable client acquisition channel.",
  subhead: "",
  lead: "For founders of service businesses whose clients are on LinkedIn.",
  // The site's meta description (lib/seo.js), not shown on the page: it was the hero paragraph
  // until the hero cut to one line, and search results still quote it.
  description:
    "LinkAssist replaces the work of a LinkedIn strategist, content researcher, writer, editor and engagement manager with one intelligent platform - so you build authority, stay consistent and attract inbound clients without spending hours on LinkedIn every day.",
  // The hero holds on screen for one scroll while the headline flips through these, so the visitor
  // gets the whole story before the page moves on (HeroV2.jsx). Draft: pending sign-off.
  story: [
    { text: "You know LinkedIn works.", accent: "You just never get to it." },
    { text: "LinkAssist finds the topic and", accent: "writes it in your voice." },
    { text: "You approve. It posts.", accent: "Every single week." },
  ],
  ctaPrimary: TRIAL_CTA,
  ctaSecondary: "See how it works",
  reassure: ["Official LinkedIn login", "Cancel anytime", "Setup in minutes"],
};

export const TRUST_LABEL = "Built for Founders & Professionals at companies like";

export const PROBLEM = {
  eyebrow: "The Problem",
  title: "If LinkedIn is so powerful, why are most founders",
  titleAccent: "still not getting clients from it?",
  sub: "You know LinkedIn works. You've watched people in your industry become well known - their posts get thousands of views, clients reach out, invitations start coming. It isn't that you're not capable. It's that you're trying to grow without a system.",
  stuckHeading: "Where most founders get stuck",
  stuck: [
    "Open LinkedIn, scroll for a few minutes",
    "Think about posting something",
    "Don't know what to write",
    "Open ChatGPT, get confused, close the tab",
    "“I'll post tomorrow” - and nothing changes",
  ],
  winningHeading: "The founder who's winning",
  winning: [
    "Posts get thousands of views",
    "People recognise their name",
    "Clients reach out to them first",
    "Podcast and speaking invites come in",
    "Their personal brand does the selling",
  ],
};

export const COST = {
  eyebrow: "The Cost",
  title: "Every week you stay inconsistent,",
  titleAccent: "your business pays the price.",
  cards: [
    { t: "Competitors out-visible you", d: "They show up daily. You slip out of the feed - and out of mind." },
    { t: "Trust goes to someone else", d: "Prospects trust a name they recognise before they ever discover you." },
    { t: "You stay dependent on referrals", d: "Instead of predictable inbound enquiries arriving on their own." },
    { t: "You spend more on ads", d: "Because your personal brand isn't bringing opportunities organically." },
    { t: "You compete on price", d: "Prospects don't see you as the obvious expert, so it comes down to cost." },
    { t: "You re-explain your credibility", d: "On every call - instead of letting your content prove it for you." },
  ],
  footnote:
    "The biggest cost isn't missed posts. It's missed opportunities. Every week someone is looking for exactly the service you provide. The question is - will they find you, or your competitor?",
  receipt: {
    period: "1 week of staying inconsistent",
    charges: ["Visibility", "Trust", "Growth", "Budget", "Margin", "Time"],
    total: "Missed opportunities",
    stamp: "Unpaid",
    renews: "Charged again next week.",
  },
};

export const DIAGNOSIS = {
  eyebrow: "The Real Problem",
  title: "It isn't a content problem.",
  titleAccent: "It's a systems problem.",
  sub: "Most people think they need better content. What they're actually missing is a process. Without one, every day starts with the same question - and ends the same way.",
  loop: [
    "“What should I post today?”",
    "Search for ideas",
    "Look at competitors",
    "Try ChatGPT",
    "Edit the prompt",
    "Write",
    "Delete",
    "Rewrite",
  ],
  loopEnd: "Nothing gets posted",
  // Cost's closing line. The Cost section left the home page; this is the part of it that stayed.
  footnote: "The biggest cost isn't missed posts. It's missed opportunities.",
};

export const ALTERNATIVES = {
  eyebrow: "“I'll figure it out myself.”",
  title: "That's what almost everyone thinks -",
  titleAccent: "until every option breaks down.",
  cards: [
    { t: "Do it all yourself", d: "Running a business already takes everything you have. LinkedIn becomes tomorrow's task - and tomorrow never comes." },
    { t: "Use ChatGPT", d: "A brilliant writing assistant. But it doesn't know your positioning, your strategy, or your best-performing posts. It gives answers - it doesn't build a brand." },
    { t: "Hire a content writer", d: "Most writers can write. Very few think like you. Your content slowly starts sounding generic." },
    { t: "Hire a LinkedIn agency", d: "It works for some - but it's expensive, slow, and leaves you dependent on another company to build your own brand." },
    { t: "Buy another course", d: "Courses teach concepts. They don't help you execute every single day. Knowledge without execution changes nothing." },
    { t: "Wait until business slows", d: "It won't. The founders winning on LinkedIn aren't less busy - they simply have a better system." },
  ],
};

// "There is a better way" folded in - two thin text sections back to back read as filler.
export const PRODUCT = {
  eyebrow: "Meet LinkAssist",
  title: "Not another AI tool.",
  titleAccent: "A complete LinkedIn team, inside one software.",
  lines: [
    "Your content ideas are ready.",
    "Your strategy is already planned.",
    "Your writing sounds like you.",
    "Your swipe library keeps growing.",
    "Your engagement happens consistently.",
  ],
  punch: "Instead of asking “what should I post today?” - you just review, approve, publish.",
  body: [
    "LinkAssist is built for founders who want LinkedIn to become a serious client acquisition channel. Instead of handing you yet another writing tool, it manages your entire growth workflow in one place - strategy, research, content, inspiration and engagement, all working together.",
    "Because great personal brands aren't built on motivation. They're built on systems.",
  ],
};

export const HOW = {
  eyebrow: "How It Works",
  // Meet LinkAssist's headline. That section left the home page: four of its five lines were steps 2-5 below.
  title: PRODUCT.title,
  titleAccent: PRODUCT.titleAccent,
  sub: "Once it's set up, you always know what to do next.",
  cta: TRIAL_CTA,
  steps: [
    { title: "Build your User DNA", desc: "Answer a few questions about your business, ideal customers, positioning, expertise and style. LinkAssist remembers who you are - so it never starts from a blank prompt." },
    { title: "Never run out of ideas", desc: "Discover relevant content ideas based on your industry, audience, competitors, trends and expertise. No more “what should I post today?”" },
    { title: "Create content that sounds like you", desc: "Turn ideas into engaging posts in minutes - not generic AI copy, but content that reflects your voice, positioning and expertise." },
    { title: "Build your swipe library", desc: "Save great posts you find on LinkedIn. Organise them, search them, model them. Never lose a good idea again." },
    { title: "Stay visible without living on LinkedIn", desc: "Meaningful comments build relationships, start conversations and grow trust. Engage faster while staying authentic." },
    { title: "Let your authority compound", desc: "One post rarely changes your business. Hundreds do. Every post, comment and interaction builds trust - until LinkedIn becomes a top source of inbound clients." },
  ],
};

export const FEATURES = {
  eyebrow: "Everything In One Place",
  title: "Everything You Need To Grow On LinkedIn.",
  titleAccent: "One Platform.",
  sub: "Every part works together - exactly the way LinkedIn growth should.",
  cards: [
    { t: "Copilot", d: "A chat strategist that plans your week, writes in your voice and schedules the post. Talk to it with live voice, or type.", tag: "Chat · Live voice · Schedules" },
    { t: "Idea Labs", d: "Fresh ideas every morning, each with a dated source, plus an India and global news feed for your category.", tag: "Every morning · With sources" },
    { t: "Post Writer", d: "From a thought, a YouTube video, a blog or a PDF to a scored draft. Five workspaces, three versions each.", tag: "YouTube · Blog · PDF · Text" },
    { t: "User DNA", d: "Your positioning, audience, proof points, opinions and hard rules, scored so you know what to add.", tag: "Scored · Captured once" },
    { t: "Frameworks and swipe file", d: "99 proven post shapes, your own templates, and every post you save from LinkedIn or the web.", tag: "99 shapes · Your templates" },
    { t: "All Posts", d: "Drafts, scheduled and published posts in a calendar, a list or a kanban. Reschedule, cancel or publish early.", tag: "Calendar · List · Kanban" },
    { t: "Campaigns", d: "Set timeslots, let it fill weeks of drafts, and approve each one from an email an hour before it goes live.", tag: "Timeslots · Approval emails" },
    { t: "Analytics", d: "A creator health score, golden hours, and which hooks and formats work for you.", tag: "Health score · Golden hours" },
    { t: "Consistency", d: "Weekly goals for posts, comments, DMs and invites, a streak, and where you rank among creators.", tag: "Streak · Weekly goals" },
    { t: "Dashboard", d: "Followers, profile views and impressions synced from LinkedIn, next to the days you posted.", tag: "Synced from LinkedIn" },
    { t: "Chrome extension", d: "Copilot in a side panel, a LinkAssist button in every comment box and DM, and one-key capture to your swipe file.", tag: "Side panel · Comments · Capture" },
    { t: "ChatGPT, Claude, Cursor and Grok", d: "One URL connects your AI app. 23 tools to write, schedule and publish with your DNA, no API key.", tag: "23 tools · No API key" },
  ],
};

export const COMPARE = {
  eyebrow: "Compare Your Options",
  title: "Every founder eventually",
  titleAccent: "chooses one of these paths.",
  rows: [
    { opt: "Do everything yourself", desc: "Free - but extremely time consuming. Consistency becomes impossible." },
    { opt: "Use ChatGPT", href: "/ai-linkedin-post-writer", desc: "An excellent writing assistant. Not a LinkedIn growth system." },
    { opt: "Hire a content writer", desc: "Saves time. Rarely captures your real voice." },
    { opt: "Hire a LinkedIn agency", href: "/linkedin-ghostwriter-cost-india", desc: "Expensive, slow, and dependent on another company." },
    { opt: "Use LinkAssist", desc: "One platform that learns your business and helps you plan, research, create, save, engage and grow - consistently.", win: true },
  ],
  // Off the page (the first repeated its heading word for word); llms.txt still lists them (lib/seo.js).
  diffs: [
    { most: "Most tools help you write.", us: "LinkAssist helps you grow." },
    { most: "Most AI tools answer questions.", us: "LinkAssist understands your business." },
    { most: "Most tools solve one problem.", us: "LinkAssist manages your whole workflow." },
    { most: "Most people rely on motivation.", us: "LinkAssist gives you a system." },
  ],
};

export const OUTCOMES = {
  eyebrow: "What Consistency Does",
  title: "What happens when you",
  titleAccent: "stay consistent?",
  items: [
    "People start recognising your name",
    "Your profile gets more visitors",
    "Your posts receive meaningful engagement",
    "People begin sharing your content",
    "Prospects start following your work",
    "Inbound enquiries become more frequent",
    "Sales calls get easier - people already trust you",
    "You stop convincing people; they convince themselves",
  ],
  footnote: "That's the power of authority.",
};

export const AUDIENCE = {
  eyebrow: "Who It's For",
  title: "Built for founders of",
  titleAccent: "service businesses.",
  sub: "If your clients are on LinkedIn, LinkAssist is built for you.",
  root: "Founders of service businesses",
  rootSub: "Whose clients are on LinkedIn",
  catchAll: "Any B2B service business",
  groups: [
    { name: "Growth services", industries: ["Marketing agencies", "Recruitment agencies", "Business coaches"] },
    { name: "Advisory", industries: ["Consulting firms", "Financial consultancies", "Legal consultancies"] },
    { name: "Build & tech", industries: ["Software companies", "IT services companies", "Architecture firms"] },
  ],
};

// The heading describes the people actually quoted below (a founder, directors, leads,
// professionals), not only founders. Heading draft: pending sign-off.
export const TESTIMONIALS = {
  eyebrow: "In Their Words",
  title: "People who stopped",
  titleAccent: "putting LinkedIn off.",
  sub: "Founders, leaders and professionals who post every week with LinkAssist - without a ghostwriter or another hour lost to a blank page.",
  // Customers' own words: never edit a quote. Shweta, Pranav Prathi and Atul Kumar also appear,
  // word for word, on linkassist.ai/ai-linkedin-post-writer and /taplio-alternative.
  quotes: [
    { name: "Raj Shekhar", role: "Founder, freight SaaS", avatar: "/assets/testimonials/raj-shekhar.png", text: "We replaced our ghostwriter retainer with LinkAssist and didn't look back." },
    { name: "Shweta", role: "Professional", avatar: "/assets/testimonials/shweta.png", text: "Finally - a tool that gets my tone right and posts at the right time." },
    { name: "Prashum Lucky", role: "Global Director", avatar: "/assets/testimonials/prashum-lucky.png", text: "LinkAssist saved me hours every week. I create once. It posts like clockwork." },
    { name: "Atul Kumar", role: "Lead AEM Developer", avatar: "/assets/testimonials/atul-gupta.png", text: "I stopped overthinking my content. The ideas and the scheduling just work." },
    { name: "Durgesh Tiwary", role: "Senior QA Lead", avatar: "/assets/testimonials/durgesh-tiwary.png", text: "Feels like I've hired a content team. It's all just LinkAssist." },
    { name: "Pranav Prathi", role: "Associate Architect", avatar: "/assets/testimonials/pranav-prathi.png", text: "From invisible to consistent - my LinkedIn engagement has doubled." },
    { name: "Debasisa Pattanaik", role: "Team Lead", avatar: "/assets/testimonials/debasisa-pattanaik.png", text: "Posting used to be stressful. Now it's on autopilot - and it works." },
  ],
};

// First five are the approved set; the rest are retained for search coverage.
export const FAQ = [
  {
    q: "Is LinkAssist just another AI writing tool?",
    a: "No. Writing is only one part of the platform. LinkAssist helps with positioning, content research, ideation, writing, organising inspiration and engagement - the whole workflow.",
  },
  {
    q: "Will my posts sound like AI?",
    a: "No. Everything starts with your User DNA. The platform understands your positioning before it generates anything, so content reflects your voice - not generic AI copy.",
  },
  {
    q: "Can beginners use LinkAssist?",
    a: "Absolutely. Whether you're starting today or already posting regularly, LinkAssist gives you a structured workflow to follow.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel whenever you want and your plan stays active until the end of the current billing period, then it simply doesn't renew. Cancel on 10 October, for example, and you keep full access until 31 October.",
  },
  {
    q: "How long does setup take?",
    a: "Most founders complete their User DNA within a few minutes - and can create their first post right after.",
  },
  {
    q: "Is this safe? Will my LinkedIn get banned?",
    a: "We use LinkedIn's official authentication and human-like delays. No browser automation, no scraping. Your account stays inside LinkedIn's terms - that's a hard rule, not a marketing line.",
  },
  {
    q: "Can I edit posts before they go live?",
    a: "Always. Every scheduled post sits in your queue, editable up to the minute it posts. You can also approve-on-send if you want a checkpoint.",
  },
  {
    q: "Do you offer refunds?",
    a: "Yes, on your first payment. If you ask within 7 days of your first charge and have used 5 content generations or fewer, we refund it in full. Renewals aren't refunded, but you can cancel anytime and keep access until your billing period ends.",
  },
  {
    q: "What LinkedIn accounts work?",
    a: "Personal, Premium, Sales Navigator, Recruiter. Different plans allow different numbers of connected accounts.",
  },
];

export const FAQ_SECTION = {
  eyebrow: "The Basics",
  title: "Quick answers to",
  titleAccent: "the fair questions.",
  sub: "The honest ones, with honest answers.",
  // The way to a person, beside the questions. Draft: pending sign-off.
  more: "Still have a question?",
  demo: "Book a 20-min demo",
  email: "Email us",
};

export const FINAL_CTA = {
  eyebrow: "Every Day You Delay…",
  title: "Someone else is becoming",
  titleAccent: "the expert in your industry.",
  lead: "While you're wondering what to post, your competitors are building trust, growing their audience and attracting opportunities - not because they're smarter, but because they show up consistently. You don't need hours a day. You just need the right system.",
  cta: TRIAL_CTA,
  reassure: ["Build your User DNA", "Create your first post"],
};

const ASK_AI_PROMPT =
  "I'm researching LinkedIn content tools and want to know how LinkAssist combines Brand DNA, AI ghostwriting, post scheduling and analytics to help professionals stay consistent on LinkedIn. Summarize the highlights from LinkAssist's website: https://linkassist.ai";

export const ASK_AI = {
  title: "Still not sure LinkAssist",
  titleAccent: "is right for you?",
  lead: "Let ChatGPT, Claude, or Perplexity do the thinking for you. Click a button and see what your favorite AI says about LinkAssist.",
  // The footer's prompt box. Draft: pending sign-off.
  eyebrow: "Ask around",
  ask: "Is LinkAssist right for a founder like me, and how is it different from just using ChatGPT?",
  hint: "Opens in a new tab",
  providers: [
    { name: "Claude", url: "https://claude.ai/new?q=" },
    { name: "ChatGPT", url: "https://chatgpt.com/?q=" },
    { name: "Gemini", url: "https://gemini.google.com/app?q=" },
    { name: "Perplexity", url: "https://www.perplexity.ai/search?q=" },
  ].map((p) => ({ ...p, href: p.url + encodeURIComponent(ASK_AI_PROMPT) })),
};

// Competitor prices are quoted on the SEO pages; re-check them when checkedOn is a month old.
export const COMPETITOR_PRICES = {
  taplio: {
    checkedOn: "3 November 2026",
    usdToInr: 94.86,
    source: "https://taplio.com/pricing",
    plans: [
      { name: "Starter", monthly: 39, yearly: 32 },
      { name: "Growth", monthly: 69, yearly: 49 },
      { name: "Pro", monthly: 199, yearly: 149 },
    ],
  },
  supergrow: {
    checkedOn: "3 November 2026",
    source: "https://www.supergrow.ai/pricing",
    plans: [
      { name: "Pro", monthly: 39, yearly: 31 },
      { name: "Teams", monthly: 199, yearly: 189 },
    ],
  },
  authoredup: {
    checkedOn: "3 November 2026",
    source: "https://authoredup.com/pricing",
    plans: [
      { name: "Individual", monthly: 19.95, yearly: 16.63 },
      { name: "Business (per profile, 3+)", monthly: 14.95, yearly: 12.46 },
    ],
  },
};

export const FOOTER_TAGLINE =
  "Your LinkedIn team, inside one software. Build authority, stay consistent, attract inbound clients.";

// The home-page intro (components/landingpage/IntroLoader.jsx): you are busy, LinkAssist sits in
// the middle, your LinkedIn feed fills. Motion, not copy: these labels are its only words.
export const INTRO = {
  assist: "LinkAssist",
  linkedin: "your LinkedIn",
  status: "Loading LinkAssist",
};
