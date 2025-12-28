"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Search,
  FileText,
  Link as LinkIcon,
  Type,
  Image as ImageIcon,
  Hash,
} from "lucide-react";

export default function SeoAnalyzer({
  title = "",
  slug = "",
  content = "",
  excerpt = "",
  metaTitle = "",
  metaDescription = "",
  focusKeyword = "",
  featuredImage = null,
}) {
  const analysis = useMemo(() => {
    const checks = [];
    let score = 0;
    const maxScore = 100;

    // Strip HTML from content for analysis
    const plainContent = content.replace(/<[^>]*>/g, "").trim();
    const wordCount = plainContent
      .split(/\s+/)
      .filter((w) => w.length > 0).length;

    // Title checks
    const effectiveTitle = metaTitle || title;
    const titleLength = effectiveTitle.length;

    if (titleLength > 0 && titleLength <= 60) {
      checks.push({
        id: "title-length",
        status: "good",
        message: `Title length is good (${titleLength} characters)`,
        icon: Type,
      });
      score += 10;
    } else if (titleLength > 60) {
      checks.push({
        id: "title-length",
        status: "warning",
        message: `Title is too long (${titleLength}/60 characters)`,
        icon: Type,
      });
      score += 5;
    } else {
      checks.push({
        id: "title-length",
        status: "error",
        message: "Title is missing",
        icon: Type,
      });
    }

    // Meta description checks
    const effectiveDescription = metaDescription || excerpt;
    const descLength = effectiveDescription.length;

    if (descLength >= 120 && descLength <= 160) {
      checks.push({
        id: "meta-desc",
        status: "good",
        message: `Meta description length is optimal (${descLength} characters)`,
        icon: FileText,
      });
      score += 10;
    } else if (descLength > 0 && descLength < 120) {
      checks.push({
        id: "meta-desc",
        status: "warning",
        message: `Meta description is short (${descLength}/120-160 characters)`,
        icon: FileText,
      });
      score += 5;
    } else if (descLength > 160) {
      checks.push({
        id: "meta-desc",
        status: "warning",
        message: `Meta description is too long (${descLength}/160 characters)`,
        icon: FileText,
      });
      score += 5;
    } else {
      checks.push({
        id: "meta-desc",
        status: "error",
        message: "Meta description is missing",
        icon: FileText,
      });
    }

    // Focus keyword checks
    if (focusKeyword) {
      const keywordLower = focusKeyword.toLowerCase();
      const titleHasKeyword = effectiveTitle
        .toLowerCase()
        .includes(keywordLower);
      const slugHasKeyword = slug
        .toLowerCase()
        .includes(keywordLower.replace(/\s+/g, "-"));
      const descHasKeyword = effectiveDescription
        .toLowerCase()
        .includes(keywordLower);
      const contentHasKeyword = plainContent
        .toLowerCase()
        .includes(keywordLower);

      // Keyword in title
      if (titleHasKeyword) {
        checks.push({
          id: "keyword-title",
          status: "good",
          message: "Focus keyword found in title",
          icon: Hash,
        });
        score += 15;
      } else {
        checks.push({
          id: "keyword-title",
          status: "error",
          message: "Focus keyword not in title",
          icon: Hash,
        });
      }

      // Keyword in slug
      if (slugHasKeyword) {
        checks.push({
          id: "keyword-slug",
          status: "good",
          message: "Focus keyword found in URL slug",
          icon: LinkIcon,
        });
        score += 10;
      } else {
        checks.push({
          id: "keyword-slug",
          status: "warning",
          message: "Focus keyword not in URL slug",
          icon: LinkIcon,
        });
      }

      // Keyword in description
      if (descHasKeyword) {
        checks.push({
          id: "keyword-desc",
          status: "good",
          message: "Focus keyword found in meta description",
          icon: FileText,
        });
        score += 10;
      } else {
        checks.push({
          id: "keyword-desc",
          status: "warning",
          message: "Focus keyword not in meta description",
          icon: FileText,
        });
      }

      // Keyword in content
      if (contentHasKeyword) {
        // Calculate keyword density
        const keywordCount = (
          plainContent.toLowerCase().match(new RegExp(keywordLower, "g")) || []
        ).length;
        const density =
          wordCount > 0 ? ((keywordCount / wordCount) * 100).toFixed(1) : 0;

        if (density >= 0.5 && density <= 2.5) {
          checks.push({
            id: "keyword-content",
            status: "good",
            message: `Keyword density is optimal (${density}%)`,
            icon: Hash,
          });
          score += 15;
        } else if (density < 0.5) {
          checks.push({
            id: "keyword-content",
            status: "warning",
            message: `Keyword density is low (${density}%, aim for 0.5-2.5%)`,
            icon: Hash,
          });
          score += 5;
        } else {
          checks.push({
            id: "keyword-content",
            status: "warning",
            message: `Keyword density is high (${density}%, may look spammy)`,
            icon: Hash,
          });
          score += 5;
        }
      } else {
        checks.push({
          id: "keyword-content",
          status: "error",
          message: "Focus keyword not found in content",
          icon: Hash,
        });
      }
    } else {
      checks.push({
        id: "keyword-missing",
        status: "warning",
        message: "No focus keyword set",
        icon: Hash,
      });
    }

    // Content length check
    if (wordCount >= 1500) {
      checks.push({
        id: "content-length",
        status: "good",
        message: `Content length is excellent (${wordCount} words)`,
        icon: FileText,
      });
      score += 15;
    } else if (wordCount >= 800) {
      checks.push({
        id: "content-length",
        status: "good",
        message: `Content length is good (${wordCount} words)`,
        icon: FileText,
      });
      score += 10;
    } else if (wordCount >= 300) {
      checks.push({
        id: "content-length",
        status: "warning",
        message: `Content is short (${wordCount} words, aim for 800+)`,
        icon: FileText,
      });
      score += 5;
    } else {
      checks.push({
        id: "content-length",
        status: "error",
        message: `Content is too short (${wordCount} words, minimum 300)`,
        icon: FileText,
      });
    }

    // Featured image check
    if (featuredImage?.url) {
      if (featuredImage.alt) {
        checks.push({
          id: "featured-image",
          status: "good",
          message: "Featured image has alt text",
          icon: ImageIcon,
        });
        score += 10;
      } else {
        checks.push({
          id: "featured-image",
          status: "warning",
          message: "Featured image missing alt text",
          icon: ImageIcon,
        });
        score += 5;
      }
    } else {
      checks.push({
        id: "featured-image",
        status: "warning",
        message: "No featured image set",
        icon: ImageIcon,
      });
    }

    // Slug checks
    if (slug) {
      if (slug.length <= 50) {
        checks.push({
          id: "slug-length",
          status: "good",
          message: "URL slug is concise",
          icon: LinkIcon,
        });
        score += 5;
      } else {
        checks.push({
          id: "slug-length",
          status: "warning",
          message: "URL slug is long, consider shortening",
          icon: LinkIcon,
        });
      }
    }

    // Heading structure check
    const hasH2 = /<h2[^>]*>/i.test(content);
    const hasH3 = /<h3[^>]*>/i.test(content);

    if (hasH2 && hasH3) {
      checks.push({
        id: "headings",
        status: "good",
        message: "Good heading structure (H2, H3 used)",
        icon: Type,
      });
      score += 5;
    } else if (hasH2 || hasH3) {
      checks.push({
        id: "headings",
        status: "warning",
        message: "Add more subheadings for better structure",
        icon: Type,
      });
      score += 3;
    } else if (wordCount > 300) {
      checks.push({
        id: "headings",
        status: "error",
        message: "No subheadings found, add H2/H3 tags",
        icon: Type,
      });
    }

    // Internal links check
    const linkMatches = content.match(/<a[^>]+href="[^"]*"[^>]*>/gi) || [];
    const internalLinks = linkMatches.filter(
      (link) => link.includes("/blog/") || link.includes("linkassist.ai")
    ).length;

    if (internalLinks >= 2) {
      checks.push({
        id: "internal-links",
        status: "good",
        message: `Good internal linking (${internalLinks} links)`,
        icon: LinkIcon,
      });
      score += 5;
    } else if (internalLinks === 1) {
      checks.push({
        id: "internal-links",
        status: "warning",
        message: "Add more internal links to related posts",
        icon: LinkIcon,
      });
      score += 2;
    } else if (wordCount > 300) {
      checks.push({
        id: "internal-links",
        status: "warning",
        message: "No internal links found",
        icon: LinkIcon,
      });
    }

    // Calculate final score (cap at 100)
    const finalScore = Math.min(Math.round(score), 100);

    return {
      score: finalScore,
      checks,
      wordCount,
    };
  }, [
    title,
    slug,
    content,
    excerpt,
    metaTitle,
    metaDescription,
    focusKeyword,
    featuredImage,
  ]);

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    if (score >= 40) return "text-orange-500";
    return "text-red-500";
  };

  const getScoreLabel = (score) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Needs Work";
    return "Poor";
  };

  const getProgressColor = (score) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    if (score >= 40) return "bg-orange-500";
    return "bg-red-500";
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "good":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            SEO Analysis
          </span>
          <div className="flex items-center gap-2">
            <span
              className={`text-2xl font-bold ${getScoreColor(analysis.score)}`}
            >
              {analysis.score}
            </span>
            <Badge variant={analysis.score >= 60 ? "default" : "destructive"}>
              {getScoreLabel(analysis.score)}
            </Badge>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Score Progress Bar */}
        <div className="space-y-1">
          <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${getProgressColor(
                analysis.score
              )}`}
              style={{ width: `${analysis.score}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground text-right">
            {analysis.wordCount} words
          </p>
        </div>

        {/* Checks List */}
        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {analysis.checks.map((check) => {
            const IconComponent = check.icon;
            return (
              <div
                key={check.id}
                className="flex items-start gap-2 text-sm p-2 rounded-lg bg-muted/50"
              >
                {getStatusIcon(check.status)}
                <IconComponent className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="flex-1">{check.message}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
