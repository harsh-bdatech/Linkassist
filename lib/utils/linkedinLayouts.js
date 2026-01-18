// lib/utils/linkedinLayouts.js

export const LINKEDIN_LAYOUTS = {
  'hook-story-cta': {
    name: 'Hook → Story → CTA',
    template: `[Your attention-grabbing hook here]

[Tell your story or share your insight]

[Share the key learning or outcome]

[Clear call-to-action]

#hashtag1 #hashtag2 #hashtag3`,
    description: 'Perfect for storytelling and engagement'
  },
  
  'listicle': {
    name: '3-5 Point Listicle',
    template: `[Hook: Why this list matters]

Here are the 5 key points:

1️⃣ [First point]

2️⃣ [Second point]

3️⃣ [Third point]

4️⃣ [Fourth point]

5️⃣ [Fifth point]

Which one resonates most with you?

#hashtag1 #hashtag2`,
    description: 'Easy to scan, high engagement'
  },
  
  'question': {
    name: 'Question Format',
    template: `[Thought-provoking question]

Here's why this matters:

[Your perspective]

[Supporting evidence or story]

What's your take? Drop it in the comments 👇

#hashtag1 #hashtag2`,
    description: 'Drives comments and discussion'
  },
  
  'announcement': {
    name: 'Announcement',
    template: `🚀 Big news!

[What you're announcing]

Why this matters:
• [Benefit 1]
• [Benefit 2]
• [Benefit 3]

[Call to action or next steps]

#hashtag1 #hashtag2`,
    description: 'Product launches, milestones, updates'
  },
  
  'before-after': {
    name: 'Before/After Transformation',
    template: `❌ Before:
[Describe the problem/old situation]

✅ After:
[Describe the solution/new situation]

Here's what changed:

[Key insight or lesson]

[Actionable tip for readers]

Have you experienced something similar?

#hashtag1 #hashtag2`,
    description: 'Shows transformation and results'
  }
};

export function applyLayout(layoutKey) {
  return LINKEDIN_LAYOUTS[layoutKey]?.template || '';
}
