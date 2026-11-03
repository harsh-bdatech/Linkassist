import {
  AnswerBox, CtaRow, FaqPanel, InteriorPage, LegalList, LegalSection, LegalTable, QuotePanel, TextLink,
} from "@/components/landingpage/InteriorPage";
import { breadcrumbLd, faqLdFor, ldJson, livePrices, pageMeta } from "@/lib/seo";

export const revalidate = 300;

const PATH = "/ai-linkedin-post-writer";

export const metadata = pageMeta({
  path: PATH,
  title: "AI LinkedIn Post Writer That Sounds Like You | LinkAssist",
  description:
    "Turn a thought, YouTube video, blog or PDF into LinkedIn posts in your voice. User DNA learns your positioning, opinions and rules. Free to start.",
});

const FAQ_ITEMS = [
  { q: "Can AI write LinkedIn posts in my voice?", a: "Yes, if it has your material. LinkAssist's User DNA stores your positioning, audience, opinions, proof points and hard rules, and learns from your own LinkedIn posts. Every draft starts from that, not from a blank prompt." },
  { q: "Will the posts sound like AI?", a: "Every post runs through rules that strip the usual AI tells, including em dashes and a blocklist of overused phrases. The more complete your User DNA, the more it sounds like you. A quick edit to add one detail only you know makes the biggest difference." },
  { q: "Can I turn a YouTube video or PDF into a LinkedIn post?", a: "Yes. Post Writer takes a YouTube URL, a blog URL, a PDF, a voice note or raw text and turns it into posts. The Chrome extension can do the same from the page you're on." },
  { q: "Does editing or regenerating a post use my quota?", a: "No. One post is used when a new post is generated or saved. Edits, regenerating with feedback, hook variations, scheduling and publishing are free." },
  { q: "Are my posts used to train AI models?", a: "No. Your posts and DNA are used only to generate content for you." },
  { q: "How long does setup take?", a: "Most founders complete their User DNA in a few minutes and create their first post right after." },
  { q: "Is there a free plan?", a: "Yes. Free includes 5 AI posts a month, the basic AI Post Writer and User DNA. See linkassist.ai/pricing for the full list." },
];

export default async function PostWriterPage() {
  const { growth, premium } = await livePrices();

  return (
    <InteriorPage
      label="LinkAssist · AI post writer"
      eyebrow="Post Writer · User DNA"
      title="The AI LinkedIn post writer that starts from you,"
      accent="not a blank prompt"
      sub="Tell LinkAssist who you are once: your positioning, audience, proof, opinions and the rules you never break. Then turn a thought, a voice note, a YouTube video, a blog or a PDF into a LinkedIn post that sounds like you on a good day."
      ctaCopy={{ eyebrow: "Post Writer", title: "Write like someone who's done the work.", titleAccent: "Faster.", cta: "Build your User DNA" }}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(faqLdFor(FAQ_ITEMS), breadcrumbLd(PATH, "AI LinkedIn post writer")) }} />

      <div>
        <CtaRow trial="Write your first post free" href="#user-dna" label="See how User DNA works" />
        <p style={{ marginTop: 12, font: "400 13px/1.4 var(--font-sans-brand)", color: "#525B66" }}>Free plan includes 5 AI posts a month and User DNA. No card needed.</p>
      </div>

      <AnswerBox title="How do you make AI LinkedIn posts sound like you?">
        Give the AI your material, not just a topic. LinkAssist&apos;s User DNA stores your positioning, audience, proof points, strong opinions and hard rules, scores how complete they are, and adds what it learns from your own LinkedIn posts. Post Writer drafts from that every time, then strips common AI tells such as em dashes and overused phrases. You edit the last 10%, and the post keeps your fingerprint.
      </AnswerBox>

      <LegalSection n={1} title="Why do ChatGPT posts all sound the same?">
        <p>Paste a topic into a blank chat and you get the average of the internet. Same cadence. Same &quot;here&apos;s the truth nobody talks about&quot; hook. Same five tidy lessons and an &quot;Agree?&quot; at the end.</p>
        <p>Nothing in it is wrong. It&apos;s just interchangeable. Your best posts had a strange opening, a specific client story, and an opinion someone might disagree with. That&apos;s what people remember when they need what you sell.</p>
        <p>Longer prompts help a little. They still don&apos;t know your client stories, your hard takes, or how you talk on a sales call. Voice isn&apos;t a tone slider. It&apos;s a pile of small, consistent choices that a writer needs to remember. <TextLink href="/blog/linkedin-voice-matching-beats-chatgpt">Read: Your LinkedIn posts sound like ChatGPT. That&apos;s the problem.</TextLink></p>
      </LegalSection>

      <div id="user-dna" style={{ scrollMarginTop: 110 }}>
        <LegalSection n={2} title="User DNA: the memory a blank prompt doesn't have" intro="Set it up in a few minutes. It gets better every week.">
          <LegalTable
            head={["What you tell it", "Why it matters"]}
            rows={[
              ["About you, topics and goal. What you do, who you help, up to three content pillars, and whether you want leads, authority or a personal brand", "Fewer topics mean a sharper, more recognisable authority"],
              ["Your voice. Tone, sentence rhythm, emoji habits, favourite hooks", "Drafts match how you actually write"],
              ["Your takes. One-line opinions others in your industry argue with", "Posts with a point of view get remembered"],
              ["Your proof. Wins, numbers, shipped projects, client milestones", "Claims become evidence"],
              ["Hard rules. Words you never use (\"thrilled to announce\", \"game-changer\"), topics to avoid, limits like \"never criticise competitors by name\"", "The AI won't cross your lines"],
              ["Reference photos. Up to 5", "Custom avatar images that look like you"],
            ]}
          />
          <p><strong>It&apos;s scored, so you know what to add.</strong> An AI Readiness Score shows how well LinkAssist understands you, split between your answers and your synced LinkedIn data. It tells you exactly what&apos;s missing, like a strong opinion or a proof point, instead of asking for more words.</p>
          <p><strong>It learns, and you can correct it.</strong> LinkAssist notes what it observes from your LinkedIn profile and posts, and what Copilot learns in chat. If it gets something wrong, tell it. The correction overrides the learned version everywhere.</p>
        </LegalSection>
      </div>

      <LegalSection n={3} title="Post Writer: from anything to a ready post">
        <LegalList items={[
          "A thought or story. Type it, or click the mic and talk.",
          "A YouTube video. Paste the link. LinkAssist transcribes it, pulls the key lessons and writes hook-led posts.",
          "A blog or article URL. It strips the web fluff and turns the takeaways into a post.",
          "A PDF. Whitepapers, reports, decks. It extracts the data points that matter.",
          "Rough notes. Meeting notes, transcripts, brain dumps.",
          "No idea at all. Jump to Idea Labs for today's ideas, each with a dated source.",
        ]} />
        <p><strong>Five workspaces, three versions each.</strong> Work on up to five posts at once, autosaved across devices. Each keeps up to three versions you can flip between. Pick a length: Short (30 to 80 words), Medium (80 to 180) or Long (180 to 350).</p>
        <p><strong>Start from a proven shape, or your own.</strong> Use one of 99 proven post frameworks, your own templates, or a post from your swipe file as the structure. Your DNA fills it with your experience.</p>
        <p><strong>Fix it in a sentence.</strong> Type &quot;punchier hook&quot; or &quot;cut the second paragraph&quot; and regenerate in place. Edits and regenerations don&apos;t use another post.</p>
        <p><strong>See it before LinkedIn does.</strong> Live desktop and mobile previews show exact line breaks and where &quot;see more&quot; cuts in. Add up to 9 images, AI images or a custom avatar.</p>
        <p><strong>Post, schedule or hand it to a campaign.</strong> Post now, schedule up to 30 days ahead (paid plans), add a follow-up first comment for links, or let Campaigns fill weeks of drafts for you to approve.</p>
      </LegalSection>

      <LegalSection n={4} title="LinkAssist vs a blank ChatGPT prompt">
        <LegalTable
          head={["", "Blank ChatGPT prompt", "LinkAssist Post Writer"]}
          rows={[
            ["Knows your positioning and audience", "Only what you paste each time", "Stored in User DNA, used every time"],
            ["Your opinions and proof points", "Rarely", "Built in, and scored for completeness"],
            ["Your hard rules and banned phrases", "You repeat them every prompt", "Saved once, enforced on every draft"],
            ["Removes common AI tells", "No", "Yes: em dashes, blocklisted phrases, hook and length checks"],
            ["Learns from your own posts", "No", "Yes, from synced LinkedIn activity"],
            ["Sources: YouTube, blog, PDF", "Copy-paste, varies", "One-click import"],
            ["LinkedIn preview with \"see more\" cutoff", "No", "Desktop and mobile"],
            ["Schedule and publish", "No", "Yes"],
            ["Your posts used to train AI models", "Depends on your settings", "No. Used only to write for you"],
          ]}
        />
        <p>You can still use ChatGPT. <TextLink href="/mcp">Connect it to LinkAssist with MCP</TextLink> and it writes with your DNA. Prefer a person? See <TextLink href="/linkedin-ghostwriter-cost-india">what a ghostwriter costs in India</TextLink>.</p>
      </LegalSection>

      <QuotePanel
        title="What users say"
        quotes={[
          ["Finally - a tool that gets my tone right and posts at the right time.", "Shweta", "Professional"],
          ["From invisible to consistent - my LinkedIn engagement has doubled.", "Pranav Prathi", "Associate Architect"],
        ]}
      />

      <LegalSection n={5} title="Start free. Upgrade when it's working.">
        <LegalList items={[
          "Free, ₹0: 5 AI posts a month, the basic AI Post Writer and User DNA.",
          `Growth${growth ? `, ${growth} a month plus GST` : ""}: 50 posts, Advanced Post Writer, unlimited ideas and AI comments, scheduling, campaigns, MCP.`,
          `Premium${premium ? `, ${premium} a month plus GST` : ""}: everything in Growth, with a dedicated account manager.`,
        ]} />
        <CtaRow trial="Write your first post free" label="Compare plans" />
      </LegalSection>

      <FaqPanel items={FAQ_ITEMS} />
    </InteriorPage>
  );
}
