"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Save,
  Loader2,
  ArrowLeft,
  Image as ImageIcon,
  Link as LinkIcon,
  Settings,
  FileText,
  ExternalLink,
  Trash2,
  Twitter,
  Code,
  Globe,
  Calendar,
  Target,
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import SeoAnalyzer from "@/components/admin/SeoAnalyzer";
import SerpPreview from "@/components/admin/SerpPreview";
import InternalLinkSuggestions from "@/components/admin/InternalLinkSuggestions";

const LexicalEditor = dynamic(
  () => import("@/components/admin/LexicalEditor"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[400px] bg-muted border rounded-lg flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    ),
  }
);

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const postId = params.slug;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState({ json: "", html: "" });
  const [initialContent, setInitialContent] = useState(null);

  // Basic fields
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [status, setStatus] = useState("draft");
  const [featured, setFeatured] = useState(false);

  // SEO fields
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [metaKeywords, setMetaKeywords] = useState("");
  const [canonicalUrl, setCanonicalUrl] = useState("");

  // OG Tags
  const [ogTitle, setOgTitle] = useState("");
  const [ogDescription, setOgDescription] = useState("");
  const [ogImage, setOgImage] = useState("");
  const [ogType, setOgType] = useState("article");
  const [ogLocale, setOgLocale] = useState("en_US");

  // Twitter Cards
  const [twitterCard, setTwitterCard] = useState("summary_large_image");
  const [twitterTitle, setTwitterTitle] = useState("");
  const [twitterDescription, setTwitterDescription] = useState("");
  const [twitterImage, setTwitterImage] = useState("");
  const [twitterSite, setTwitterSite] = useState("");
  const [twitterCreator, setTwitterCreator] = useState("");

  // Schema Markup
  const [pageType, setPageType] = useState("BlogPosting");
  const [customSchema, setCustomSchema] = useState("");

  // Additional Settings
  const [language, setLanguage] = useState("en");
  const [nofollow, setNofollow] = useState(true);
  const [publishDate, setPublishDate] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);

  // Focus Keyword for SEO
  const [focusKeyword, setFocusKeyword] = useState("");

  // Category
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);

  // Featured Image
  const [featuredImage, setFeaturedImage] = useState({
    url: "",
    alt: "",
    title: "",
  });

  useEffect(() => {
    fetchPost();
    fetchCategories();
  }, [postId]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data || []);
      }
    } catch (error) {
      console.error("Failed to fetch categories");
    }
  };

  const fetchPost = async () => {
    try {
      const res = await fetch(`/api/posts/${postId}`);
      if (!res.ok) throw new Error("Post not found");

      const post = await res.json();

      setTitle(post.title || "");
      setSlug(post.slug || "");
      setExcerpt(post.excerpt || "");
      setStatus(post.status || "draft");
      setFeatured(post.featured || false);
      setMetaTitle(post.metaTitle || "");
      setMetaDescription(post.metaDescription || "");
      setMetaKeywords(post.metaKeywords?.join(", ") || "");
      setCanonicalUrl(post.canonicalUrl || "");

      // OG Tags
      setOgTitle(post.ogTags?.title || "");
      setOgDescription(post.ogTags?.description || "");
      setOgImage(post.ogTags?.image || "");
      setOgType(post.ogTags?.type || "article");
      setOgLocale(post.ogTags?.locale || "en_US");

      // Twitter Cards
      setTwitterCard(post.twitterCards?.card || "summary_large_image");
      setTwitterTitle(post.twitterCards?.title || "");
      setTwitterDescription(post.twitterCards?.description || "");
      setTwitterImage(post.twitterCards?.image || "");
      setTwitterSite(post.twitterCards?.site || "");
      setTwitterCreator(post.twitterCards?.creator || "");

      // Schema
      setPageType(post.pageType || "BlogPosting");
      setCustomSchema(post.schema ? JSON.stringify(post.schema, null, 2) : "");

      // Additional Settings
      setLanguage(post.language || "en");
      setNofollow(post.nofollow !== false);
      setPublishDate(
        post.publishedAt
          ? new Date(post.publishedAt).toISOString().slice(0, 16)
          : ""
      );
      setUpdatedAt(post.updatedAt);

      // Focus Keyword and Category
      setFocusKeyword(post.focusKeyword || "");
      setCategory(post.category?._id || post.category || "none");

      setFeaturedImage(post.featuredImage || { url: "", alt: "", title: "" });

      // Set content for editor - both current and initial
      const postContent = post.content || "";
      setContent({ json: "", html: postContent });
      setInitialContent(postContent);
    } catch (error) {
      toast.error("Failed to load post");
      router.push("/admin/posts");
    } finally {
      setLoading(false);
    }
  };

  const handleEditorChange = useCallback(({ json, html }) => {
    setContent({ json, html });
  }, []);

  const handleSave = async (publishStatus = status) => {
    if (!title.trim()) {
      toast.error("Please enter a title");
      return;
    }

    setSaving(true);

    try {
      const postData = {
        title,
        slug,
        content: content.html,
        excerpt,
        status: publishStatus,
        featured,
        metaTitle,
        metaDescription,
        metaKeywords: metaKeywords
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
        canonicalUrl,
        ogTags: {
          title: ogTitle || title,
          description: ogDescription || excerpt,
          image: ogImage || featuredImage.url,
          type: ogType,
          locale: ogLocale,
        },
        twitterCards: {
          card: twitterCard,
          title: twitterTitle || title,
          description: twitterDescription || excerpt,
          image: twitterImage || ogImage || featuredImage.url,
          site: twitterSite,
          creator: twitterCreator,
        },
        pageType,
        schema: customSchema ? JSON.parse(customSchema) : null,
        language,
        nofollow,
        publishedAt: publishDate
          ? new Date(publishDate)
          : publishStatus === "published" && !publishDate
          ? new Date()
          : null,
        featuredImage,
        focusKeyword,
        category: category && category !== "none" ? category : null,
      };

      const res = await fetch(`/api/posts/${postId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to save post");
      }

      toast.success(
        publishStatus === "published" ? "Post published!" : "Changes saved!"
      );

      // Update status if changed
      if (publishStatus !== status) {
        setStatus(publishStatus);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/posts">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Edit Post</h1>
            <p className="text-muted-foreground mt-1">
              {status === "published" ? (
                <Link
                  href={`/blog/${slug}`}
                  target="_blank"
                  className="flex items-center gap-1 hover:text-primary"
                >
                  /blog/{slug} <ExternalLink className="h-3 w-3" />
                </Link>
              ) : (
                `Draft - /blog/${slug}`
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={() => handleSave(status)}
            disabled={saving}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save Changes
          </Button>
        </div>
      </div>

      {/* Main Content - Same layout as NewPostPage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter post title..."
                  className="text-lg font-medium"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">URL Slug</Label>
                <div className="flex items-center">
                  <span className="text-muted-foreground text-sm mr-2">
                    /blog/
                  </span>
                  <Input
                    id="slug"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="post-url-slug"
                    className=""
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Content
              </CardTitle>
            </CardHeader>
            <CardContent>
              <LexicalEditor
                initialHtml={initialContent}
                onChange={handleEditorChange}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Excerpt</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Write a short summary of your post..."
                className="min-h-[100px]"
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="featured">Featured Post</Label>
                <Switch
                  id="featured"
                  checked={featured}
                  onCheckedChange={setFeatured}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="nofollow">NoFollow Links</Label>
                  <p className="text-xs text-muted-foreground">
                    Apply nofollow to external links
                  </p>
                </div>
                <Switch
                  id="nofollow"
                  checked={nofollow}
                  onCheckedChange={setNofollow}
                />
              </div>

              <div className="space-y-2">
                <Label>Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                    <SelectItem value="de">German</SelectItem>
                    <SelectItem value="hi">Hindi</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Publish Date</Label>
                <Input
                  type="datetime-local"
                  value={publishDate}
                  onChange={(e) => setPublishDate(e.target.value)}
                />
              </div>

              {updatedAt && (
                <p className="text-xs text-muted-foreground">
                  Last updated: {new Date(updatedAt).toLocaleString()}
                </p>
              )}
            </CardContent>
          </Card>

          {/* SEO Focus Keyword */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Focus Keyword
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Input
                  value={focusKeyword}
                  onChange={(e) => setFocusKeyword(e.target.value)}
                  placeholder="Enter main keyword..."
                />
                <p className="text-xs text-muted-foreground">
                  The primary keyword to optimize this post for search engines.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Category */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No Category</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat._id} value={cat._id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* SEO Analysis Tools */}
          <SeoAnalyzer
            title={title}
            metaTitle={metaTitle}
            metaDescription={metaDescription}
            focusKeyword={focusKeyword}
            content={content.html}
            slug={slug}
            featuredImage={featuredImage}
          />

          <SerpPreview
            title={title}
            slug={slug}
            metaTitle={metaTitle}
            metaDescription={metaDescription}
            excerpt={excerpt}
            ogTitle={ogTitle}
            ogDescription={ogDescription}
            ogImage={ogImage}
            featuredImage={featuredImage}
          />

          <InternalLinkSuggestions currentPostId={postId} category={category} />

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Featured Image
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input
                  value={featuredImage.url}
                  onChange={(e) =>
                    setFeaturedImage((prev) => ({
                      ...prev,
                      url: e.target.value,
                    }))
                  }
                  placeholder="https://..."
                  className=""
                />
              </div>
              {featuredImage.url && (
                <img
                  src={featuredImage.url}
                  alt="Preview"
                  className="w-full rounded-lg"
                  onError={(e) => (e.target.style.display = "none")}
                />
              )}
              <div className="space-y-2">
                <Label>Alt Text</Label>
                <Input
                  value={featuredImage.alt}
                  onChange={(e) =>
                    setFeaturedImage((prev) => ({
                      ...prev,
                      alt: e.target.value,
                    }))
                  }
                  placeholder="Image description for SEO"
                  className=""
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LinkIcon className="h-5 w-5" />
                SEO
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="meta" className="w-full">
                <TabsList className="grid grid-cols-4 w-full">
                  <TabsTrigger value="meta">Meta</TabsTrigger>
                  <TabsTrigger value="og">OG</TabsTrigger>
                  <TabsTrigger value="twitter">Twitter</TabsTrigger>
                  <TabsTrigger value="schema">Schema</TabsTrigger>
                </TabsList>

                <TabsContent value="meta" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Meta Title</Label>
                    <Input
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      placeholder={title || "Page title"}
                      className=""
                    />
                    <p className="text-xs text-muted-foreground">
                      {(metaTitle || title).length}/60 characters
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label>Meta Description</Label>
                    <Textarea
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                      placeholder={excerpt || "Page description"}
                      className=""
                    />
                    <p className="text-xs text-muted-foreground">
                      {(metaDescription || excerpt).length}/160 characters
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label>Keywords</Label>
                    <Input
                      value={metaKeywords}
                      onChange={(e) => setMetaKeywords(e.target.value)}
                      placeholder="keyword1, keyword2"
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Canonical URL</Label>
                    <Input
                      value={canonicalUrl}
                      onChange={(e) => setCanonicalUrl(e.target.value)}
                      placeholder="https://linkassist.ai/blog/..."
                      className=""
                    />
                  </div>
                </TabsContent>

                <TabsContent value="og" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>OG Title</Label>
                    <Input
                      value={ogTitle}
                      onChange={(e) => setOgTitle(e.target.value)}
                      placeholder={title}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>OG Description</Label>
                    <Textarea
                      value={ogDescription}
                      onChange={(e) => setOgDescription(e.target.value)}
                      placeholder={excerpt}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>OG Image URL</Label>
                    <Input
                      value={ogImage}
                      onChange={(e) => setOgImage(e.target.value)}
                      placeholder={featuredImage.url}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>OG Type</Label>
                    <Select value={ogType} onValueChange={setOgType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="article">Article</SelectItem>
                        <SelectItem value="website">Website</SelectItem>
                        <SelectItem value="blog">Blog</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>OG Locale</Label>
                    <Select value={ogLocale} onValueChange={setOgLocale}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en_US">English (US)</SelectItem>
                        <SelectItem value="en_GB">English (UK)</SelectItem>
                        <SelectItem value="es_ES">Spanish</SelectItem>
                        <SelectItem value="fr_FR">French</SelectItem>
                        <SelectItem value="de_DE">German</SelectItem>
                        <SelectItem value="hi_IN">Hindi</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>

                <TabsContent value="twitter" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Card Type</Label>
                    <Select value={twitterCard} onValueChange={setTwitterCard}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="summary_large_image">
                          Summary Large Image
                        </SelectItem>
                        <SelectItem value="summary">Summary</SelectItem>
                        <SelectItem value="player">Player</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Twitter Title</Label>
                    <Input
                      value={twitterTitle}
                      onChange={(e) => setTwitterTitle(e.target.value)}
                      placeholder={title || "Title for Twitter"}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Twitter Description</Label>
                    <Textarea
                      value={twitterDescription}
                      onChange={(e) => setTwitterDescription(e.target.value)}
                      placeholder={excerpt || "Description for Twitter"}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Twitter Image URL</Label>
                    <Input
                      value={twitterImage}
                      onChange={(e) => setTwitterImage(e.target.value)}
                      placeholder={
                        ogImage || featuredImage.url || "https://..."
                      }
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Twitter Site (@username)</Label>
                    <Input
                      value={twitterSite}
                      onChange={(e) => setTwitterSite(e.target.value)}
                      placeholder="@yoursite"
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Twitter Creator (@username)</Label>
                    <Input
                      value={twitterCreator}
                      onChange={(e) => setTwitterCreator(e.target.value)}
                      placeholder="@authorhandle"
                      className=""
                    />
                  </div>
                </TabsContent>

                <TabsContent value="schema" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label>Page Type</Label>
                    <Select value={pageType} onValueChange={setPageType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BlogPosting">
                          Blog Posting
                        </SelectItem>
                        <SelectItem value="Article">Article</SelectItem>
                        <SelectItem value="TechArticle">
                          Tech Article
                        </SelectItem>
                        <SelectItem value="HowTo">How To</SelectItem>
                        <SelectItem value="FAQPage">FAQ Page</SelectItem>
                        <SelectItem value="NewsArticle">
                          News Article
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Schema type for structured data markup
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label>Custom Schema (JSON-LD)</Label>
                    <Textarea
                      value={customSchema}
                      onChange={(e) => setCustomSchema(e.target.value)}
                      placeholder={`{\n  "@context": "https://schema.org",\n  "@type": "BlogPosting",\n  ...\n}`}
                      className="font-mono text-sm min-h-[200px]"
                    />
                    <p className="text-xs text-muted-foreground">
                      Leave empty to auto-generate. Must be valid JSON.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
