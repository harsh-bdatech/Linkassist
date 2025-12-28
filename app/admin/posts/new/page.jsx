"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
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
  Eye, 
  Loader2, 
  ArrowLeft,
  Image as ImageIcon,
  Link as LinkIcon,
  Settings,
  FileText,
  Twitter,
  Code,
  Globe,
  Calendar,
  Target
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import SeoAnalyzer from "@/components/admin/SeoAnalyzer";
import SerpPreview from "@/components/admin/SerpPreview";
import InternalLinkSuggestions from "@/components/admin/InternalLinkSuggestions";

// Dynamic import for Lexical editor (client-side only)
const LexicalEditor = dynamic(
  () => import("@/components/admin/LexicalEditor"),
  { 
    ssr: false,
    loading: () => (
      <div className="h-[400px] bg-muted border rounded-lg flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }
);

export default function NewPostPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState({ json: "", html: "" });
  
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
  
  // Focus Keyword for SEO
  const [focusKeyword, setFocusKeyword] = useState("");
  
  // Category for internal linking
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  
  // Featured Image
  const [featuredImage, setFeaturedImage] = useState({
    url: "",
    alt: "",
    title: "",
  });
  
  // Fetch categories on mount
  useEffect(() => {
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
    fetchCategories();
  }, []);

  // Auto-generate slug from title
  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    
    // Auto-generate slug if not manually edited
    if (!slug || slug === generateSlug(title)) {
      setSlug(generateSlug(newTitle));
    }
  };

  const generateSlug = (text) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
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
        slug: slug || generateSlug(title),
        content: content.html,
        excerpt,
        status: publishStatus,
        featured,
        category: category || null,
        focusKeyword,
        metaTitle,
        metaDescription,
        metaKeywords: metaKeywords.split(",").map(k => k.trim()).filter(Boolean),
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
        publishedAt: publishDate ? new Date(publishDate) : (publishStatus === 'published' ? new Date() : null),
        featuredImage,
      };

      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Failed to save post");
      }

      const post = await res.json();
      toast.success(publishStatus === "published" ? "Post published!" : "Draft saved!");
      router.push(`/admin/posts/edit/${post._id}`);
      
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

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
            <h1 className="text-2xl font-bold">New Post</h1>
            <p className="text-muted-foreground mt-1">Create a new blog post</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => handleSave("draft")}
            disabled={saving}
            className=""
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Draft"}
          </Button>
          <Button
            onClick={() => handleSave("published")}
            disabled={saving}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Publish"}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <Card className="">
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={handleTitleChange}
                  placeholder="Enter post title..."
                  className="text-lg font-medium"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug" className="">URL Slug</Label>
                <div className="flex items-center">
                  <span className="text-muted-foreground text-sm mr-2">/blog/</span>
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

          {/* Content Editor */}
          <Card className="">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Content
              </CardTitle>
            </CardHeader>
            <CardContent>
              <LexicalEditor onChange={handleEditorChange} />
            </CardContent>
          </Card>

          {/* Excerpt */}
          <Card className="">
            <CardHeader>
              <CardTitle className="">Excerpt</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Write a short summary of your post..."
                className="min-h-[100px]"
              />
              <p className="text-xs text-muted-foreground mt-2">
                This will be used in post previews and meta description if not set.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Publish Settings */}
          <Card className="">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat._id} value={cat._id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="featured" className="">Featured Post</Label>
                <Switch
                  id="featured"
                  checked={featured}
                  onCheckedChange={setFeatured}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="nofollow" className="">NoFollow Links</Label>
                  <p className="text-xs text-muted-foreground">Apply nofollow to external links</p>
                </div>
                <Switch
                  id="nofollow"
                  checked={nofollow}
                  onCheckedChange={setNofollow}
                />
              </div>
              <div className="space-y-2">
                <Label className="">Language</Label>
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
                <Label className="">Publish Date</Label>
                <Input
                  type="datetime-local"
                  value={publishDate}
                  onChange={(e) => setPublishDate(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">Leave empty for immediate publish</p>
              </div>
            </CardContent>
          </Card>

          {/* Featured Image */}
          <Card className="">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Featured Image
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="">Image URL</Label>
                <Input
                  value={featuredImage.url}
                  onChange={(e) => setFeaturedImage(prev => ({ ...prev, url: e.target.value }))}
                  placeholder="https://..."
                  className=""
                />
              </div>
              {featuredImage.url && (
                <img 
                  src={featuredImage.url} 
                  alt="Preview" 
                  className="w-full rounded-lg"
                  onError={(e) => e.target.style.display = 'none'}
                />
              )}
              <div className="space-y-2">
                <Label className="">Alt Text</Label>
                <Input
                  value={featuredImage.alt}
                  onChange={(e) => setFeaturedImage(prev => ({ ...prev, alt: e.target.value }))}
                  placeholder="Image description for SEO"
                  className=""
                />
              </div>
            </CardContent>
          </Card>

          {/* Focus Keyword */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Target className="h-5 w-5" />
                Focus Keyword
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Input
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
                placeholder="e.g., linkedin growth tips"
                className=""
              />
              <p className="text-xs text-muted-foreground mt-2">
                The main keyword you want this post to rank for.
              </p>
            </CardContent>
          </Card>

          {/* SEO Score */}
          <SeoAnalyzer
            title={title}
            slug={slug}
            content={content.html}
            excerpt={excerpt}
            metaTitle={metaTitle}
            metaDescription={metaDescription}
            focusKeyword={focusKeyword}
            featuredImage={featuredImage}
          />

          {/* SERP Preview */}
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

          {/* Internal Link Suggestions */}
          <InternalLinkSuggestions
            category={category}
            content={content.html}
          />

          {/* SEO Settings */}
          <Card className="">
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
                    <Label className="">Meta Title</Label>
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
                    <Label className="">Meta Description</Label>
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
                    <Label className="">Keywords</Label>
                    <Input
                      value={metaKeywords}
                      onChange={(e) => setMetaKeywords(e.target.value)}
                      placeholder="keyword1, keyword2, keyword3"
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="">Canonical URL</Label>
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
                    <Label className="">OG Title</Label>
                    <Input
                      value={ogTitle}
                      onChange={(e) => setOgTitle(e.target.value)}
                      placeholder={title || "Title for social sharing"}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="">OG Description</Label>
                    <Textarea
                      value={ogDescription}
                      onChange={(e) => setOgDescription(e.target.value)}
                      placeholder={excerpt || "Description for social sharing"}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="">OG Image URL</Label>
                    <Input
                      value={ogImage}
                      onChange={(e) => setOgImage(e.target.value)}
                      placeholder={featuredImage.url || "https://..."}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="">OG Type</Label>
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
                    <Label className="">OG Locale</Label>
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
                    <Label className="">Card Type</Label>
                    <Select value={twitterCard} onValueChange={setTwitterCard}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="summary_large_image">Summary Large Image</SelectItem>
                        <SelectItem value="summary">Summary</SelectItem>
                        <SelectItem value="player">Player</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="">Twitter Title</Label>
                    <Input
                      value={twitterTitle}
                      onChange={(e) => setTwitterTitle(e.target.value)}
                      placeholder={title || "Title for Twitter"}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="">Twitter Description</Label>
                    <Textarea
                      value={twitterDescription}
                      onChange={(e) => setTwitterDescription(e.target.value)}
                      placeholder={excerpt || "Description for Twitter"}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="">Twitter Image URL</Label>
                    <Input
                      value={twitterImage}
                      onChange={(e) => setTwitterImage(e.target.value)}
                      placeholder={ogImage || featuredImage.url || "https://..."}
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="">Twitter Site (@username)</Label>
                    <Input
                      value={twitterSite}
                      onChange={(e) => setTwitterSite(e.target.value)}
                      placeholder="@yoursite"
                      className=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="">Twitter Creator (@username)</Label>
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
                    <Label className="">Page Type</Label>
                    <Select value={pageType} onValueChange={setPageType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BlogPosting">Blog Posting</SelectItem>
                        <SelectItem value="Article">Article</SelectItem>
                        <SelectItem value="TechArticle">Tech Article</SelectItem>
                        <SelectItem value="HowTo">How To</SelectItem>
                        <SelectItem value="FAQPage">FAQ Page</SelectItem>
                        <SelectItem value="NewsArticle">News Article</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      Schema type for structured data markup
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label className="">Custom Schema (JSON-LD)</Label>
                    <Textarea
                      value={customSchema}
                      onChange={(e) => setCustomSchema(e.target.value)}
                      placeholder={`{\n  "@context": "https://schema.org",\n  "@type": "BlogPosting",\n  ...\n}`}
                      className="font-mono text-sm min-h-[200px]"
                    />
                    <p className="text-xs text-muted-foreground">
                      Leave empty to auto-generate based on page type. Must be valid JSON.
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
