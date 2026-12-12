"use client";

import { useEffect, useMemo, useState } from "react";
import { BLOG_AUTHOR } from "@/lib/blogAuthor";
import { V2 } from "@/components/landingpage/Tokens";
import Image from "next/image";
import { useToast } from "@/components/ui/use-toast";
import {
  Calendar,
  Clock,
  Link as LinkIcon,
  Copy,
  Check,
  ArrowRight,
} from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";

// Category is a name string in list payloads and may be an object on the enriched post.
const categoryName = (c) => (typeof c === "string" ? c : c?.name) || null;
const categorySlug = (c) => (typeof c === "string" ? null : c?.slug) || null;

const eyebrow = {
  font: "600 11px/1 var(--font-sans-brand), sans-serif", color: V2.coral,
  letterSpacing: ".18em", textTransform: "uppercase",
};

const metaChip = {
  display: "inline-flex",
  alignItems: "center",
  gap: 7,
  font: "500 12.5px/1 var(--font-sans-brand), sans-serif",
  color: "#525B66",
};

function ShareButton({ href, onClick, label, children }) {
  const base = {
    width: 38,
    height: 38,
    borderRadius: 9999,
    border: "1px solid rgba(15,20,26,0.10)",
    background: "#fff",
    color: "#525B66",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "background .15s, color .15s, border-color .15s",
  };
  const hoverIn = (e) => {
    e.currentTarget.style.background = V2.coral;
    e.currentTarget.style.borderColor = V2.coral;
    e.currentTarget.style.color = "#fff";
  };
  const hoverOut = (e) => {
    e.currentTarget.style.background = "#fff";
    e.currentTarget.style.borderColor = "rgba(15,20,26,0.10)";
    e.currentTarget.style.color = "#525B66";
  };

  if (onClick) {
    return (
      <button type="button" onClick={onClick} aria-label={label} style={base}
              onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
        {children}
      </button>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} style={base}
       onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
      {children}
    </a>
  );
}

export default function BlogPostClient({ post, relatedPosts }) {
  const [readingProgress, setReadingProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [activeHeading, setActiveHeading] = useState("");
  const { toast } = useToast();

  const postUrl = post.canonicalUrl || post.url;
  const authorName = BLOG_AUTHOR;
  const catName = categoryName(post.category);
  const catSlug = categorySlug(post.category);
  const readingTime = Math.max(1, post.readingTime || 1);
  // Heading ids are already in post.content; the TOC must link to them, never invent its own.
  const tableOfContents = useMemo(
    () => (post.headings || []).filter((h) => h.id && (h.level === 2 || h.level === 3)),
    [post.headings],
  );
  const faqs = (post.faqs || [])
    .map((f) => ({ q: f.question || f.q, a: f.answer || f.a }))
    .filter((f) => f.q && f.a);
  const takeaways = (post.keyTakeaways || []).filter(Boolean);

  const shareTargets = [
    { key: "twitter", label: "Share on X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(postUrl)}`,
      icon: FaXTwitter },
    { key: "linkedin", label: "Share on LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`,
      icon: FaLinkedin },
    { key: "facebook", label: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`,
      icon: FaFacebook },
  ];

  // View ping goes through our own route so the CMS key never reaches the browser.
  useEffect(() => {
    const url = `/api/blog/views/${encodeURIComponent(post.slug)}`;
    try {
      if (navigator.sendBeacon?.(url)) return;
    } catch {}
    fetch(url, { method: "POST", keepalive: true }).catch(() => {});
  }, [post.slug]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight the section being read.
  useEffect(() => {
    if (tableOfContents.length < 2) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActiveHeading(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -70% 0px" },
    );
    tableOfContents.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [tableOfContents]);

  const copyArticleAsMarkdown = async () => {
    let markdown = `# ${post.title}\n\n`;
    markdown += `**Author:** ${authorName}\n`;
    markdown += `**Date:** ${new Date(post.publishedAt).toLocaleDateString(
      "en-US",
      {
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    )}\n`;
    markdown += `**Category:** ${catName || "General"}\n`;
    markdown += `**Read Time:** ${readingTime} min\n`;
    markdown += `**Source:** ${postUrl}\n\n`;
    markdown += `---\n\n`;

    // Strip HTML and convert to markdown-like format
    const textContent = (post.content || "")
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, "\n## $1\n\n")
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, "\n### $1\n\n")
      .replace(/<p[^>]*>(.*?)<\/p>/gi, "$1\n\n")
      .replace(/<[^>]*>/g, "");

    markdown += textContent;

    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const formattedDate = new Date(post.publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      {/* Reading progress - sits below the nav */}
      <div className="fixed top-16 left-0 right-0 z-40" style={{ height: 3, background: "rgba(15,20,26,0.06)" }}>
        <div style={{
          height: "100%", width: `${readingProgress}%`,
          background: V2.coral, transition: "width .15s linear",
        }} />
      </div>

      <main style={{ overflowX: "hidden" }}>
        {/* HERO */}
        <section className="relative overflow-hidden"
                 style={{ background: V2.cream, paddingTop: 56, paddingBottom: 56 }}>
          <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <div style={{ position: "absolute", top: -140, right: -100, width: 520, height: 520,
                          background: "radial-gradient(closest-side, rgba(10,102,194,0.16), transparent 70%)",
                          filter: "blur(8px)" }} />
          </div>

          {/* Same 1120 container as the cover, body and related grid below, so the
              hero shares their left edge instead of floating in a narrower column. */}
          <div className="relative mx-auto max-w-[1120px] px-6">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2"
                 style={{ font: "500 12.5px/1 var(--font-sans-brand), sans-serif", color: "#8B95A1" }}>
              <Link href="/blog" style={{ color: "#525B66", textDecoration: "none" }}>Blog</Link>
              <span>›</span>
              <span style={{ color: V2.coral }}>{catName || "General"}</span>
            </nav>

            {catName && (
              <Link href={catSlug ? `/blog?category=${catSlug}` : "/blog"}
                    className="inline-block" style={{ marginTop: 20, textDecoration: "none" }}>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "6px 14px", borderRadius: 9999,
                  background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
                  font: "600 11.5px/1 var(--font-sans-brand), sans-serif",
                  color: V2.coralPress, letterSpacing: ".06em", textTransform: "uppercase",
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: 9999, background: V2.coral }} />
                  {catName}
                </span>
              </Link>
            )}

            {/* Wider container, but the line length is still capped: a headline
                running the full 1120 is not readable. */}
            <h1 style={{
              marginTop: 22, maxWidth: 900,
              font: "800 clamp(2.1rem, 4.6vw, 3.5rem)/1.05 var(--font-sans-brand), sans-serif",
              color: V2.ink, letterSpacing: "-0.032em", textWrap: "balance",
            }}>
              {post.title}
            </h1>

            {post.excerpt && (
              <p style={{
                marginTop: 18, maxWidth: 680,
                font: "400 clamp(16px, 2.2vw, 18px)/1.6 var(--font-sans-brand), sans-serif",
                color: "#525B66", textWrap: "pretty",
              }}>
                {post.excerpt}
              </p>
            )}

            {/* Byline + meta */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4"
                 style={{ marginTop: 30, paddingTop: 24, borderTop: "1px solid rgba(15,20,26,0.08)" }}>
              <div className="flex items-center gap-3">
                <span style={{
                  width: 40, height: 40, borderRadius: 9999, flexShrink: 0,
                  background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Image src="/LinkAssistLogo/2.png" alt="" width={40} height={40}
                         style={{ width: 24, height: 24, objectFit: "contain" }} />
                </span>
                <div>
                  <div style={{ font: "600 13.5px/1.2 var(--font-sans-brand), sans-serif", color: V2.ink }}>
                    {authorName}
                  </div>
                  <div style={{ font: "400 12px/1.3 var(--font-sans-brand), sans-serif", color: "#8B95A1" }}>
                    Author
                  </div>
                </div>
              </div>

              <span style={metaChip}><Calendar className="w-4 h-4" style={{ color: V2.coral }} />{formattedDate}</span>
              <span style={metaChip}><Clock className="w-4 h-4" style={{ color: V2.coral }} />{readingTime} min read</span>

              <div className="flex items-center gap-2" style={{ marginLeft: "auto" }}>
                {shareTargets.map(({ key, label, href, icon: Icon }) => (
                  <ShareButton key={key} href={href} label={label}>
                    <Icon className="w-4 h-4" />
                  </ShareButton>
                ))}
                <ShareButton
                  label="Copy link"
                  onClick={() => {
                    navigator.clipboard.writeText(postUrl);
                    toast({
                      title: "Link copied!",
                      description: "Share link has been copied to clipboard.",
                    });
                  }}
                >
                  <LinkIcon className="w-4 h-4" />
                </ShareButton>
              </div>
            </div>
          </div>
        </section>

        {/* BODY */}
        <section style={{ background: "#fff", padding: "0 0 72px" }}>
          <div className="mx-auto max-w-[1120px] px-6">
            {/* Cover */}
            {post.featuredImage?.url && (
              <div style={{
                position: "relative", marginTop: -28, marginBottom: 48,
                borderRadius: 22, overflow: "hidden",
                border: "1px solid rgba(15,20,26,0.08)",
                boxShadow: "0 30px 60px -40px rgba(10,102,194,0.45)",
                aspectRatio: "16 / 7",
              }}>
                <Image src={post.featuredImage.url}
                       alt={post.featuredImage.alt || post.title}
                       fill sizes="(max-width: 1120px) 100vw, 1120px"
                       style={{ objectFit: "cover" }} priority />
              </div>
            )}

            <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
              {/* Table of contents - only earns its space on a long post */}
              {tableOfContents.length > 1 ? (
                <aside className="hidden lg:block">
                  <div style={{ position: "sticky", top: 104 }}>
                    <div style={{
                      font: "600 11px/1 var(--font-sans-brand), sans-serif", color: V2.coral,
                      letterSpacing: ".18em", textTransform: "uppercase",
                    }}>
                      On this page
                    </div>
                    <ul style={{ listStyle: "none", padding: 0, margin: "16px 0 0" }}>
                      {tableOfContents.map(({ id, text, level }) => {
                        const on = activeHeading === id;
                        return (
                          <li key={id} style={{ marginBottom: 2 }}>
                            <a href={`#${id}`}
                               style={{
                                 display: "block", padding: `7px 0 7px ${level === 3 ? 26 : 14}px`,
                                 borderLeft: `2px solid ${on ? V2.coral : "rgba(15,20,26,0.10)"}`,
                                 font: `${on ? 600 : 400} 13px/1.45 var(--font-sans-brand), sans-serif`,
                                 color: on ? V2.ink : "#8B95A1",
                                 textDecoration: "none", transition: "color .15s, border-color .15s",
                               }}>
                              {text}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </aside>
              ) : (
                <div className="hidden lg:block" />
              )}

              <article style={{ maxWidth: 720 }}>
                {post.answerSummary && (
                  <div style={{
                    marginBottom: 32, padding: "22px 24px", borderRadius: 18,
                    background: V2.cream, border: "1px solid rgba(15,20,26,0.08)",
                  }}>
                    <div style={eyebrow}>The short answer</div>
                    <p style={{ marginTop: 12, font: "500 16.5px/1.65 var(--font-sans-brand), sans-serif", color: V2.ink }}>
                      {post.answerSummary}
                    </p>
                  </div>
                )}

                {takeaways.length > 0 && (
                  <div style={{
                    marginBottom: 40, padding: "22px 24px", borderRadius: 18,
                    background: "#fff", border: "1px solid rgba(15,20,26,0.10)",
                  }}>
                    <div style={eyebrow}>Key takeaways</div>
                    <ul style={{ margin: "14px 0 0", paddingLeft: 20 }}>
                      {takeaways.map((t, i) => (
                        <li key={i} style={{ marginTop: i ? 8 : 0, font: "400 15.5px/1.6 var(--font-sans-brand), sans-serif", color: "#3D4753" }}>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="blog-v2" dangerouslySetInnerHTML={{ __html: post.content || "" }} />

                {faqs.length > 0 && (
                  <section aria-labelledby="faq-heading" style={{ marginTop: 56 }}>
                    <div style={eyebrow}>FAQ</div>
                    <h2 id="faq-heading" style={{
                      marginTop: 12, font: "800 clamp(1.4rem,2.4vw,1.8rem)/1.2 var(--font-sans-brand), sans-serif",
                      color: V2.ink, letterSpacing: "-0.02em",
                    }}>
                      Frequently asked questions
                    </h2>
                    <div style={{ marginTop: 20 }}>
                      {faqs.map((f, i) => (
                        <div key={i} style={{ padding: "18px 0", borderTop: "1px solid rgba(15,20,26,0.08)" }}>
                          <h3 style={{ font: "700 16.5px/1.4 var(--font-sans-brand), sans-serif", color: V2.ink }}>{f.q}</h3>
                          <p style={{ marginTop: 8, font: "400 15.5px/1.65 var(--font-sans-brand), sans-serif", color: "#3D4753" }}>{f.a}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {post.tags && post.tags.length > 0 && (
                  <div style={{ marginTop: 48, paddingTop: 28, borderTop: "1px solid rgba(15,20,26,0.08)" }}>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag, index) => (
                        <span key={index} style={{
                          padding: "6px 12px", borderRadius: 9999,
                          background: V2.coralTint, color: V2.coralPress,
                          font: "500 12.5px/1 var(--font-sans-brand), sans-serif",
                        }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer actions */}
                <div className="flex flex-wrap items-center justify-between gap-4"
                     style={{ marginTop: 40, paddingTop: 28, borderTop: "1px solid rgba(15,20,26,0.08)" }}>
                  <p style={{ font: "500 14px/1.5 var(--font-sans-brand), sans-serif", color: "#525B66" }}>
                    Enjoyed this article? Share it.
                  </p>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={copyArticleAsMarkdown}
                            style={{
                              display: "inline-flex", alignItems: "center", gap: 8,
                              padding: "9px 16px", borderRadius: 9999, cursor: "pointer",
                              background: "#fff", border: "1px solid rgba(15,20,26,0.12)",
                              font: "600 12.5px/1 var(--font-sans-brand), sans-serif",
                              color: copied ? V2.coral : V2.ink,
                            }}>
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? "Copied" : "Copy as Markdown"}
                    </button>
                    {shareTargets.map(({ key, label, href, icon: Icon }) => (
                      <ShareButton key={key} href={href} label={label}>
                        <Icon className="w-4 h-4" />
                      </ShareButton>
                    ))}
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* RELATED */}
        {relatedPosts.length > 0 && (
          <section style={{ background: V2.cream, padding: "72px 0 88px" }}>
            <div className="mx-auto max-w-[1120px] px-6">
              <div style={{
                font: "600 11px/1 var(--font-sans-brand), sans-serif", color: V2.coral,
                letterSpacing: ".18em", textTransform: "uppercase",
              }}>
                Keep reading
              </div>
              <h2 style={{
                marginTop: 12,
                font: "700 clamp(1.5rem,2.4vw,2rem)/1.15 var(--font-sans-brand), sans-serif",
                color: V2.ink, letterSpacing: "-0.02em",
              }}>
                Related articles
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" style={{ marginTop: 32 }}>
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.slug} href={`/blog/${relatedPost.slug}`}
                        className="group"
                        style={{
                          display: "block", textDecoration: "none",
                          background: "#fff", border: "1px solid rgba(15,20,26,0.08)",
                          borderRadius: 18, overflow: "hidden",
                          transition: "transform .2s, box-shadow .2s, border-color .2s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "translateY(-3px)";
                          e.currentTarget.style.boxShadow = "0 24px 50px -30px rgba(10,102,194,0.4)";
                          e.currentTarget.style.borderColor = "rgba(10,102,194,0.28)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "none";
                          e.currentTarget.style.boxShadow = "none";
                          e.currentTarget.style.borderColor = "rgba(15,20,26,0.08)";
                        }}>
                    <div style={{ position: "relative", aspectRatio: "16 / 9", background: V2.creamDeep }}>
                      {relatedPost.featuredImage?.url ? (
                        <Image src={relatedPost.featuredImage.url}
                               alt={relatedPost.featuredImage.alt || relatedPost.title}
                               fill sizes="(max-width: 768px) 100vw, 33vw"
                               style={{ objectFit: "cover" }} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span style={{
                            font: "800 40px/1 var(--font-sans-brand), sans-serif",
                            color: "rgba(10,102,194,0.25)",
                          }}>
                            {relatedPost.title.charAt(0)}
                          </span>
                        </div>
                      )}
                      {categoryName(relatedPost.category) && (
                        <span style={{
                          position: "absolute", bottom: 12, left: 12,
                          padding: "5px 11px", borderRadius: 9999,
                          background: V2.coral, color: "#fff",
                          font: "600 11px/1 var(--font-sans-brand), sans-serif",
                        }}>
                          {categoryName(relatedPost.category)}
                        </span>
                      )}
                    </div>

                    <div style={{ padding: "20px 20px 18px" }}>
                      <h3 className="line-clamp-2" style={{
                        font: "700 15.5px/1.35 var(--font-sans-brand), sans-serif",
                        color: V2.ink, letterSpacing: "-0.012em",
                      }}>
                        {relatedPost.title}
                      </h3>
                      <div className="flex items-center justify-between" style={{ marginTop: 14 }}>
                        <span style={{ font: "400 12px/1 var(--font-sans-brand), sans-serif", color: "#8B95A1" }}>
                          {new Date(relatedPost.publishedAt).toLocaleDateString("en-US", {
                            month: "short", day: "numeric", year: "numeric",
                          })}
                        </span>
                        <span className="inline-flex items-center gap-1"
                              style={{ font: "600 12.5px/1 var(--font-sans-brand), sans-serif", color: V2.coral }}>
                          Read <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}
