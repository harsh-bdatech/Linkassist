"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Save,
  Loader2,
  Globe,
  Code,
  Image as ImageIcon,
  FileText,
  Map,
  RefreshCw,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

export default function SeoSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Branding
  const [siteName, setSiteName] = useState("LinkAssist");
  const [favicon, setFavicon] = useState("");
  const [logo, setLogo] = useState("");

  // Title Format
  const [titleSeparator, setTitleSeparator] = useState("|");
  const [titleFormat, setTitleFormat] = useState("PageTitle | SiteName");

  // Default Meta
  const [defaultMetaDescription, setDefaultMetaDescription] = useState("");
  const [defaultOgImage, setDefaultOgImage] = useState("");

  // Code Injection
  const [analyticsCode, setAnalyticsCode] = useState("");
  const [searchConsoleCode, setSearchConsoleCode] = useState("");
  const [customHeadCode, setCustomHeadCode] = useState("");
  const [customBodyCode, setCustomBodyCode] = useState("");

  // Robots.txt
  const [robotsTxt, setRobotsTxt] = useState("");

  // Sitemap Settings
  const [sitemapIncludePosts, setSitemapIncludePosts] = useState(true);
  const [sitemapIncludeCategories, setSitemapIncludeCategories] =
    useState(true);
  const [sitemapIncludePages, setSitemapIncludePages] = useState(true);
  const [sitemapChangefreq, setSitemapChangefreq] = useState("weekly");
  const [sitemapPriority, setSitemapPriority] = useState("0.8");
  const [customSitemapUrls, setCustomSitemapUrls] = useState("");

  // Blog Settings
  const [trendingThreshold, setTrendingThreshold] = useState(500);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/seo-settings");
      if (res.ok) {
        const data = await res.json();
        if (data) {
          setSiteName(data.siteName || "LinkAssist");
          setFavicon(data.favicon || "");
          setLogo(data.logo || "");
          setTitleSeparator(data.titleSeparator || "|");
          setTitleFormat(data.titleFormat || "PageTitle | SiteName");
          setDefaultMetaDescription(data.defaultMetaDescription || "");
          setDefaultOgImage(data.defaultOgImage || "");
          setAnalyticsCode(data.analyticsCode || "");
          setSearchConsoleCode(data.searchConsoleCode || "");
          setCustomHeadCode(data.customHeadCode || "");
          setCustomBodyCode(data.customBodyCode || "");
          setRobotsTxt(data.robotsTxt || "");
          // Sitemap settings
          setSitemapIncludePosts(data.sitemapIncludePosts !== false);
          setSitemapIncludeCategories(data.sitemapIncludeCategories !== false);
          setSitemapIncludePages(data.sitemapIncludePages !== false);
          setSitemapChangefreq(data.sitemapChangefreq || "weekly");
          setSitemapPriority(data.sitemapPriority || "0.8");
          setCustomSitemapUrls(data.customSitemapUrls || "");
          // Blog settings
          setTrendingThreshold(data.trendingThreshold || 500);
        }
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/seo-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          siteName,
          favicon,
          logo,
          titleSeparator,
          titleFormat,
          defaultMetaDescription,
          defaultOgImage,
          analyticsCode,
          searchConsoleCode,
          customHeadCode,
          customBodyCode,
          robotsTxt,
          sitemapIncludePosts,
          sitemapIncludeCategories,
          sitemapIncludePages,
          sitemapChangefreq,
          sitemapPriority,
          customSitemapUrls,
          trendingThreshold,
        }),
      });

      if (res.ok) {
        toast.success("Settings saved successfully!");
      } else {
        toast.error("Failed to save settings");
      }
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const resetRobotsTxt = () => {
    const defaultRobots = `# LinkAssist Robots.txt
User-agent: *
Allow: /

# Disallow admin routes
Disallow: /admin/

# Sitemap
Sitemap: https://linkassist.in/sitemap.xml`;
    setRobotsTxt(defaultRobots);
    toast.success("Robots.txt reset to default");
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
        <div>
          <h1 className="text-2xl font-bold">SEO Settings</h1>
          <p className="text-muted-foreground mt-1">
            Configure global SEO and branding settings
          </p>
        </div>
        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
        >
          {saving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="branding" className="space-y-6">
        <TabsList className="grid grid-cols-6 w-full max-w-3xl">
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="meta">Meta & Title</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
          <TabsTrigger value="robots">Robots.txt</TabsTrigger>
          <TabsTrigger value="sitemap">Sitemap</TabsTrigger>
          <TabsTrigger value="blog">Blog</TabsTrigger>
        </TabsList>

        {/* Branding */}
        <TabsContent value="branding">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Branding
              </CardTitle>
              <CardDescription>
                Configure your site&apos;s brand identity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Site Name</Label>
                <Input
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  placeholder="LinkAssist"
                  className=""
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Favicon URL</Label>
                  <Input
                    value={favicon}
                    onChange={(e) => setFavicon(e.target.value)}
                    placeholder="https://..."
                    className=""
                  />
                  {favicon && (
                    <img src={favicon} alt="Favicon" className="h-8 w-8 mt-2" />
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Logo URL</Label>
                  <Input
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    placeholder="https://..."
                    className=""
                  />
                  {logo && <img src={logo} alt="Logo" className="h-12 mt-2" />}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Meta & Title */}
        <TabsContent value="meta">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Meta & Title Format
              </CardTitle>
              <CardDescription>
                Configure page titles and default meta tags
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Title Separator</Label>
                  <Input
                    value={titleSeparator}
                    onChange={(e) => setTitleSeparator(e.target.value)}
                    placeholder="|"
                    className="w-24"
                  />
                  <p className="text-xs text-muted-foreground">
                    Common options: | - • –
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Title Format</Label>
                  <Input
                    value={titleFormat}
                    onChange={(e) => setTitleFormat(e.target.value)}
                    placeholder="PageTitle | SiteName"
                    className=""
                  />
                  <p className="text-xs text-muted-foreground">
                    Preview: Blog Post {titleSeparator} {siteName}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Default Meta Description</Label>
                <Textarea
                  value={defaultMetaDescription}
                  onChange={(e) => setDefaultMetaDescription(e.target.value)}
                  placeholder="Default description for pages without custom meta..."
                  className=""
                />
              </div>

              <div className="space-y-2">
                <Label>Default OG Image URL</Label>
                <Input
                  value={defaultOgImage}
                  onChange={(e) => setDefaultOgImage(e.target.value)}
                  placeholder="https://..."
                  className=""
                />
                {defaultOgImage && (
                  <img
                    src={defaultOgImage}
                    alt="OG Preview"
                    className="h-32 mt-2 rounded"
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Code Injection */}
        <TabsContent value="code">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Code Injection
              </CardTitle>
              <CardDescription>
                Add analytics, verification codes, and custom scripts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Google Analytics Code</Label>
                <Textarea
                  value={analyticsCode}
                  onChange={(e) => setAnalyticsCode(e.target.value)}
                  placeholder="<!-- GA script -->"
                  className="font-mono text-sm"
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label>Search Console Verification</Label>
                <Input
                  value={searchConsoleCode}
                  onChange={(e) => setSearchConsoleCode(e.target.value)}
                  placeholder="<meta name='google-site-verification' content='...' />"
                  className="font-mono text-sm"
                />
              </div>

              {/* <div className="space-y-2">
                <Label>Custom Head Code</Label>
                <Textarea
                  value={customHeadCode}
                  onChange={(e) => setCustomHeadCode(e.target.value)}
                  placeholder="Custom scripts for <head>..."
                  className="font-mono text-sm"
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label>Custom Body Code</Label>
                <Textarea
                  value={customBodyCode}
                  onChange={(e) => setCustomBodyCode(e.target.value)}
                  placeholder="Custom scripts before </body>..."
                  className="font-mono text-sm"
                  rows={4}
                />
              </div> */}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Robots.txt */}
        <TabsContent value="robots">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Robots.txt
                  </CardTitle>
                  <CardDescription>
                    Configure search engine crawling rules
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={resetRobotsTxt}>
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset to Default
                  </Button>
                  <Link href="/robots.txt" target="_blank">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Live
                    </Button>
                  </Link>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Textarea
                value={robotsTxt}
                onChange={(e) => setRobotsTxt(e.target.value)}
                placeholder={`User-agent: *\nAllow: /\n\nSitemap: https://linkassist.in/sitemap.xml`}
                className="font-mono text-sm"
                rows={12}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sitemap Settings */}
        <TabsContent value="sitemap">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Map className="h-5 w-5" />
                      Sitemap Configuration
                    </CardTitle>
                    <CardDescription>
                      Control what's included in your XML sitemap
                    </CardDescription>
                  </div>
                  <Link href="/sitemap.xml" target="_blank">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Sitemap
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Include Options */}
                <div className="space-y-4">
                  <Label className="text-base font-semibold">
                    Include in Sitemap
                  </Label>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium">Blog Posts</p>
                        <p className="text-sm text-muted-foreground">
                          Include all published blog posts
                        </p>
                      </div>
                      <Switch
                        checked={sitemapIncludePosts}
                        onCheckedChange={setSitemapIncludePosts}
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium">Categories</p>
                        <p className="text-sm text-muted-foreground">
                          Include category pages
                        </p>
                      </div>
                      <Switch
                        checked={sitemapIncludeCategories}
                        onCheckedChange={setSitemapIncludeCategories}
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-medium">Static Pages</p>
                        <p className="text-sm text-muted-foreground">
                          About, Contact, Pricing, etc.
                        </p>
                      </div>
                      <Switch
                        checked={sitemapIncludePages}
                        onCheckedChange={setSitemapIncludePages}
                      />
                    </div>
                  </div>
                </div>

                {/* Default Settings */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Default Change Frequency</Label>
                    <select
                      value={sitemapChangefreq}
                      onChange={(e) => setSitemapChangefreq(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                    >
                      <option value="always">Always</option>
                      <option value="hourly">Hourly</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="yearly">Yearly</option>
                      <option value="never">Never</option>
                    </select>
                    <p className="text-xs text-muted-foreground">
                      How often content typically changes
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>Default Priority</Label>
                    <select
                      value={sitemapPriority}
                      onChange={(e) => setSitemapPriority(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
                    >
                      <option value="1.0">1.0 - Highest</option>
                      <option value="0.9">0.9</option>
                      <option value="0.8">0.8</option>
                      <option value="0.7">0.7</option>
                      <option value="0.6">0.6</option>
                      <option value="0.5">0.5 - Default</option>
                      <option value="0.4">0.4</option>
                      <option value="0.3">0.3</option>
                      <option value="0.2">0.2</option>
                      <option value="0.1">0.1 - Lowest</option>
                    </select>
                    <p className="text-xs text-muted-foreground">
                      Relative importance of pages
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Custom URLs */}
            <Card>
              <CardHeader>
                <CardTitle>Custom Sitemap URLs</CardTitle>
                <CardDescription>
                  Add custom URLs that should be included in the sitemap
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={customSitemapUrls}
                  onChange={(e) => setCustomSitemapUrls(e.target.value)}
                  placeholder={`# Add one URL per line\nhttps://linkassist.in/custom-page\nhttps://linkassist.in/landing/special`}
                  className="font-mono text-sm"
                  rows={6}
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Enter one URL per line. Lines starting with # are treated as
                  comments.
                </p>
              </CardContent>
            </Card>

            {/* Sitemap Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Sitemap URLs</CardTitle>
                <CardDescription>
                  Quick reference for search engine submission
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="font-mono text-sm">
                    https://linkassist.in/sitemap.xml
                  </div>
                  <Link href="/sitemap.xml" target="_blank">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
                <p className="text-xs text-muted-foreground">
                  Submit this URL to Google Search Console and other search
                  engines.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Blog Settings */}
        <TabsContent value="blog">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-4" />
                Blog Settings
              </CardTitle>
              <CardDescription>
                Configure blog post display settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="trendingThreshold">
                  Trending Badge Threshold
                </Label>
                <Input
                  id="trendingThreshold"
                  type="number"
                  min="0"
                  value={trendingThreshold}
                  onChange={(e) => setTrendingThreshold(Number(e.target.value))}
                  placeholder="500"
                  className=""
                />
                <p className="text-xs text-muted-foreground">
                  Posts with views exceeding this number will display a
                  "Trending" badge. Current: {trendingThreshold} views
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
