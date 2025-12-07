"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Save, 
  Loader2, 
  Globe, 
  Code, 
  Image as ImageIcon,
  FileText
} from "lucide-react";
import { toast } from "sonner";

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
        <div>
          <h1 className="text-2xl font-bold">SEO Settings</h1>
          <p className="text-zinc-400 mt-1">Configure global SEO and branding settings</p>
        </div>
        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
        >
          {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="branding" className="space-y-6">
        <TabsList className="bg-zinc-800">
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="meta">Meta & Title</TabsTrigger>
          <TabsTrigger value="code">Code Injection</TabsTrigger>
          <TabsTrigger value="robots">Robots.txt</TabsTrigger>
        </TabsList>

        {/* Branding */}
        <TabsContent value="branding">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Branding
              </CardTitle>
              <CardDescription>Configure your site's brand identity</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-zinc-300">Site Name</Label>
                <Input
                  value={siteName}
                  onChange={(e) => setSiteName(e.target.value)}
                  placeholder="LinkAssist"
                  className="bg-zinc-800 border-zinc-700 text-white"
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-zinc-300">Favicon URL</Label>
                  <Input
                    value={favicon}
                    onChange={(e) => setFavicon(e.target.value)}
                    placeholder="https://..."
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                  {favicon && (
                    <img src={favicon} alt="Favicon" className="h-8 w-8 mt-2" />
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label className="text-zinc-300">Logo URL</Label>
                  <Input
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    placeholder="https://..."
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                  {logo && (
                    <img src={logo} alt="Logo" className="h-12 mt-2" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Meta & Title */}
        <TabsContent value="meta">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Meta & Title Format
              </CardTitle>
              <CardDescription>Configure page titles and default meta tags</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-zinc-300">Title Separator</Label>
                  <Input
                    value={titleSeparator}
                    onChange={(e) => setTitleSeparator(e.target.value)}
                    placeholder="|"
                    className="bg-zinc-800 border-zinc-700 text-white w-24"
                  />
                  <p className="text-xs text-zinc-500">Common options: | - • –</p>
                </div>
                
                <div className="space-y-2">
                  <Label className="text-zinc-300">Title Format</Label>
                  <Input
                    value={titleFormat}
                    onChange={(e) => setTitleFormat(e.target.value)}
                    placeholder="PageTitle | SiteName"
                    className="bg-zinc-800 border-zinc-700 text-white"
                  />
                  <p className="text-xs text-zinc-500">Preview: Blog Post {titleSeparator} {siteName}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="text-zinc-300">Default Meta Description</Label>
                <Textarea
                  value={defaultMetaDescription}
                  onChange={(e) => setDefaultMetaDescription(e.target.value)}
                  placeholder="Default description for pages without custom meta..."
                  className="bg-zinc-800 border-zinc-700 text-white"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-zinc-300">Default OG Image URL</Label>
                <Input
                  value={defaultOgImage}
                  onChange={(e) => setDefaultOgImage(e.target.value)}
                  placeholder="https://..."
                  className="bg-zinc-800 border-zinc-700 text-white"
                />
                {defaultOgImage && (
                  <img src={defaultOgImage} alt="OG Preview" className="h-32 mt-2 rounded" />
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Code Injection */}
        <TabsContent value="code">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Code className="h-5 w-5" />
                Code Injection
              </CardTitle>
              <CardDescription>Add analytics, verification codes, and custom scripts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-zinc-300">Google Analytics Code</Label>
                <Textarea
                  value={analyticsCode}
                  onChange={(e) => setAnalyticsCode(e.target.value)}
                  placeholder="<!-- GA script -->"
                  className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm"
                  rows={4}
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-zinc-300">Search Console Verification</Label>
                <Input
                  value={searchConsoleCode}
                  onChange={(e) => setSearchConsoleCode(e.target.value)}
                  placeholder="<meta name='google-site-verification' content='...' />"
                  className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-zinc-300">Custom Head Code</Label>
                <Textarea
                  value={customHeadCode}
                  onChange={(e) => setCustomHeadCode(e.target.value)}
                  placeholder="Custom scripts for <head>..."
                  className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm"
                  rows={4}
                />
              </div>
              
              <div className="space-y-2">
                <Label className="text-zinc-300">Custom Body Code</Label>
                <Textarea
                  value={customBodyCode}
                  onChange={(e) => setCustomBodyCode(e.target.value)}
                  placeholder="Custom scripts before </body>..."
                  className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Robots.txt */}
        <TabsContent value="robots">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Robots.txt
              </CardTitle>
              <CardDescription>Configure search engine crawling rules</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={robotsTxt}
                onChange={(e) => setRobotsTxt(e.target.value)}
                placeholder={`User-agent: *\nAllow: /\n\nSitemap: https://linkassist.in/sitemap.xml`}
                className="bg-zinc-800 border-zinc-700 text-white font-mono text-sm"
                rows={12}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
