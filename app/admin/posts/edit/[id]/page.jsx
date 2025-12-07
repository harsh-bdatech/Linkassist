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
  Trash2
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

const LexicalEditor = dynamic(
  () => import("@/components/admin/LexicalEditor"),
  { 
    ssr: false,
    loading: () => (
      <div className="h-[400px] bg-zinc-900 border border-zinc-700 rounded-lg flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
      </div>
    )
  }
);

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const postId = params.id;
  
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
  
  // Featured Image
  const [featuredImage, setFeaturedImage] = useState({
    url: "",
    alt: "",
    title: "",
  });

  useEffect(() => {
    fetchPost();
  }, [postId]);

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
      setOgTitle(post.ogTags?.title || "");
      setOgDescription(post.ogTags?.description || "");
      setOgImage(post.ogTags?.image || "");
      setFeaturedImage(post.featuredImage || { url: "", alt: "", title: "" });
      
      // Set content for editor
      setContent({ json: "", html: post.content || "" });
      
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
        metaKeywords: metaKeywords.split(",").map(k => k.trim()).filter(Boolean),
        canonicalUrl,
        ogTags: {
          title: ogTitle || title,
          description: ogDescription || excerpt,
          image: ogImage || featuredImage.url,
        },
        featuredImage,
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

      toast.success(publishStatus === "published" ? "Post published!" : "Changes saved!");
      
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
        <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/posts">
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Edit Post</h1>
            <p className="text-zinc-400 mt-1">
              {status === 'published' ? (
                <Link 
                  href={`/blog/${slug}`} 
                  target="_blank"
                  className="flex items-center gap-1 hover:text-blue-400"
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
            variant="outline"
            onClick={() => handleSave("draft")}
            disabled={saving}
            className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Draft"}
          </Button>
          <Button
            onClick={() => handleSave("published")}
            disabled={saving}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : status === 'published' ? "Update" : "Publish"}
          </Button>
        </div>
      </div>

      {/* Main Content - Same layout as NewPostPage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-zinc-300">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter post title..."
                  className="bg-zinc-800 border-zinc-700 text-white text-lg font-medium"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug" className="text-zinc-300">URL Slug</Label>
                <div className="flex items-center">
                  <span className="text-zinc-500 text-sm mr-2">/blog/</span>
                  <Input
                    id="slug"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    placeholder="post-url-slug"
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Content
              </CardTitle>
            </CardHeader>
            <CardContent>
              <LexicalEditor onChange={handleEditorChange} />
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white">Excerpt</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Write a short summary of your post..."
                className="bg-zinc-800 border-zinc-700 text-white min-h-[100px]"
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Status</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="featured" className="text-zinc-300">Featured Post</Label>
                <Switch
                  id="featured"
                  checked={featured}
                  onCheckedChange={setFeatured}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Featured Image
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Image URL</Label>
                <Input
                  value={featuredImage.url}
                  onChange={(e) => setFeaturedImage(prev => ({ ...prev, url: e.target.value }))}
                  placeholder="https://..."
                  className="bg-zinc-800 border-zinc-700 text-white"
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
                <Label className="text-zinc-300">Alt Text</Label>
                <Input
                  value={featuredImage.alt}
                  onChange={(e) => setFeaturedImage(prev => ({ ...prev, alt: e.target.value }))}
                  placeholder="Image description for SEO"
                  className="bg-zinc-800 border-zinc-700 text-white"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <LinkIcon className="h-5 w-5" />
                SEO
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="meta" className="w-full">
                <TabsList className="w-full bg-zinc-800">
                  <TabsTrigger value="meta" className="flex-1">Meta</TabsTrigger>
                  <TabsTrigger value="og" className="flex-1">Social</TabsTrigger>
                </TabsList>
                
                <TabsContent value="meta" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Meta Title</Label>
                    <Input
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      placeholder={title || "Page title"}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Meta Description</Label>
                    <Textarea
                      value={metaDescription}
                      onChange={(e) => setMetaDescription(e.target.value)}
                      placeholder={excerpt || "Page description"}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Keywords</Label>
                    <Input
                      value={metaKeywords}
                      onChange={(e) => setMetaKeywords(e.target.value)}
                      placeholder="keyword1, keyword2"
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">Canonical URL</Label>
                    <Input
                      value={canonicalUrl}
                      onChange={(e) => setCanonicalUrl(e.target.value)}
                      placeholder="https://linkassist.in/blog/..."
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="og" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label className="text-zinc-300">OG Title</Label>
                    <Input
                      value={ogTitle}
                      onChange={(e) => setOgTitle(e.target.value)}
                      placeholder={title}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">OG Description</Label>
                    <Textarea
                      value={ogDescription}
                      onChange={(e) => setOgDescription(e.target.value)}
                      placeholder={excerpt}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-zinc-300">OG Image URL</Label>
                    <Input
                      value={ogImage}
                      onChange={(e) => setOgImage(e.target.value)}
                      placeholder={featuredImage.url}
                      className="bg-zinc-800 border-zinc-700 text-white"
                    />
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
