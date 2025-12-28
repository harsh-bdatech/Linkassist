"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Globe, Twitter, Facebook } from "lucide-react";

export default function SerpPreview({
  title = "",
  slug = "",
  metaTitle = "",
  metaDescription = "",
  excerpt = "",
  ogTitle = "",
  ogDescription = "",
  ogImage = "",
  featuredImage = null,
  siteUrl = "linkassist.ai",
  siteName = "LinkAssist",
}) {
  // Effective values (what will actually be displayed)
  const effectiveTitle = metaTitle || title || "Untitled Post";
  const effectiveDescription =
    metaDescription || excerpt || "No description available";
  const effectiveOgTitle = ogTitle || effectiveTitle;
  const effectiveOgDescription = ogDescription || effectiveDescription;
  const effectiveImage = ogImage || featuredImage?.url;

  // Google truncation
  const googleTitle =
    effectiveTitle.length > 60
      ? effectiveTitle.substring(0, 57) + "..."
      : effectiveTitle;
  const googleDescription =
    effectiveDescription.length > 160
      ? effectiveDescription.substring(0, 157) + "..."
      : effectiveDescription;

  // Social truncation
  const socialTitle =
    effectiveOgTitle.length > 70
      ? effectiveOgTitle.substring(0, 67) + "..."
      : effectiveOgTitle;
  const socialDescription =
    effectiveOgDescription.length > 200
      ? effectiveOgDescription.substring(0, 197) + "..."
      : effectiveOgDescription;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Globe className="h-5 w-5" />
          Search & Social Preview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="google" className="w-full">
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="google" className="text-xs">
              <Globe className="h-3 w-3 mr-1" />
              Google
            </TabsTrigger>
            <TabsTrigger value="twitter" className="text-xs">
              <Twitter className="h-3 w-3 mr-1" />
              Twitter
            </TabsTrigger>
            <TabsTrigger value="facebook" className="text-xs">
              <Facebook className="h-3 w-3 mr-1" />
              Facebook
            </TabsTrigger>
          </TabsList>

          {/* Google SERP Preview */}
          <TabsContent value="google" className="mt-4">
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-lg border">
              <div className="space-y-1">
                {/* URL */}
                <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400">
                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-green-500 flex-shrink-0" />
                  <span>{siteUrl}</span>
                  <span className="text-muted-foreground">
                    › blog › {slug || "post-url"}
                  </span>
                </div>
                {/* Title */}
                <h3 className="text-xl text-blue-600 dark:text-blue-400 hover:underline cursor-pointer font-normal leading-tight">
                  {googleTitle || "Page Title"}
                </h3>
                {/* Description */}
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {googleDescription || "Meta description will appear here..."}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              This is how your page will appear in Google search results.
            </p>
          </TabsContent>

          {/* Twitter Preview */}
          <TabsContent value="twitter" className="mt-4">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border overflow-hidden max-w-[500px]">
              {effectiveImage ? (
                <div className="aspect-[1.91/1] bg-muted overflow-hidden">
                  <img
                    src={effectiveImage}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                </div>
              ) : (
                <div className="aspect-[1.91/1] bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                  <span className="text-muted-foreground">No image</span>
                </div>
              )}
              <div className="p-3 border-t">
                <p className="text-sm text-muted-foreground">{siteUrl}</p>
                <h4 className="font-semibold mt-1 text-foreground">
                  {socialTitle}
                </h4>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {socialDescription}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              This is how your post will appear when shared on Twitter/X.
            </p>
          </TabsContent>

          {/* Facebook Preview */}
          <TabsContent value="facebook" className="mt-4">
            <div className="bg-white dark:bg-zinc-900 rounded-lg border overflow-hidden max-w-[500px]">
              {effectiveImage ? (
                <div className="aspect-[1.91/1] bg-muted overflow-hidden">
                  <img
                    src={effectiveImage}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                </div>
              ) : (
                <div className="aspect-[1.91/1] bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                  <span className="text-muted-foreground">No image</span>
                </div>
              )}
              <div className="p-3 border-t bg-zinc-50 dark:bg-zinc-800/50">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  {siteUrl}
                </p>
                <h4 className="font-semibold mt-1 text-foreground leading-tight">
                  {socialTitle}
                </h4>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                  {socialDescription}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              This is how your post will appear when shared on Facebook.
            </p>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
