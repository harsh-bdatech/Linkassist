"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link as LinkIcon, ExternalLink, Loader2 } from "lucide-react";
import Link from "next/link";

export default function InternalLinkSuggestions({
  currentPostId = null,
  category = null,
  tags = [],
  content = "",
}) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);
  const hasFetchedRef = useRef(false);
  const lastCategoryRef = useRef(null);
  
  const fetchSuggestions = useCallback(async (categoryId) => {
    // Don't fetch if no category or if it's "none"
    if (!categoryId || categoryId === "none") {
      setSuggestions([]);
      return;
    }
    
    setLoading(true);
    
    try {
      const params = new URLSearchParams();
      params.append('category', categoryId);
      params.append('limit', '10');
      params.append('status', 'published');
      
      const res = await fetch(`/api/posts?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        // Filter out current post and get top 5
        const filtered = (data.posts || [])
          .filter(post => post._id !== currentPostId && post.status === 'published')
          .slice(0, 5);
        setSuggestions(filtered);
      }
    } catch (error) {
      console.error("Failed to fetch suggestions:", error);
    } finally {
      setLoading(false);
    }
  }, [currentPostId]);
  
  // Fetch when category changes
  useEffect(() => {
    // Skip if category hasn't actually changed
    if (lastCategoryRef.current === category) {
      return;
    }
    
    lastCategoryRef.current = category;
    
    // Clear suggestions if no valid category
    if (!category || category === "none") {
      setSuggestions([]);
      hasFetchedRef.current = false;
      return;
    }
    
    // Fetch suggestions for the new category
    hasFetchedRef.current = true;
    fetchSuggestions(category);
  }, [category, fetchSuggestions]);
  
  const handleRefresh = () => {
    if (category && category !== "none") {
      fetchSuggestions(category);
    }
  };
  
  const copyLink = (post) => {
    const markdown = `[${post.title}](/blog/${post.slug})`;
    navigator.clipboard.writeText(markdown);
    setCopied(post._id);
    setTimeout(() => setCopied(null), 2000);
  };
  
  const copyHtml = (post) => {
    const html = `<a href="/blog/${post.slug}">${post.title}</a>`;
    navigator.clipboard.writeText(html);
    setCopied(post._id);
    setTimeout(() => setCopied(null), 2000);
  };
  
  // Check which posts are already linked in content
  const isLinked = (slug) => {
    return content.toLowerCase().includes(`/blog/${slug.toLowerCase()}`);
  };

  const hasValidCategory = category && category !== "none";

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-base">
          <span className="flex items-center gap-2">
            <LinkIcon className="h-5 w-5" />
            Internal Link Suggestions
          </span>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleRefresh} 
            disabled={loading || !hasValidCategory}
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Refresh"
            )}
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!hasValidCategory ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            Select a category to see suggestions
          </p>
        ) : loading ? (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : suggestions.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No related posts found in this category
          </p>
        ) : (
          <div className="space-y-2">
            {suggestions.map((post) => {
              const linked = isLinked(post.slug);
              
              return (
                <div 
                  key={post._id}
                  className={`flex items-start justify-between gap-2 p-2 rounded-lg text-sm ${
                    linked ? 'bg-green-500/10 border border-green-500/20' : 'bg-muted/50'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate flex items-center gap-2">
                      {post.title}
                      {linked && (
                        <Badge variant="outline" className="text-xs text-green-600 border-green-600">
                          Linked
                        </Badge>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      /blog/{post.slug}
                    </p>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="h-7 px-2"
                      onClick={() => copyLink(post)}
                      title="Copy as Markdown"
                    >
                      {copied === post._id ? "✓" : "MD"}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="h-7 px-2"
                      onClick={() => copyHtml(post)}
                      title="Copy as HTML"
                    >
                      {"</>"}
                    </Button>
                    <Link href={`/blog/${post.slug}`} target="_blank">
                      <Button variant="ghost" size="sm" className="h-7 px-2">
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <p className="text-xs text-muted-foreground mt-3">
          Click MD to copy Markdown link, {"</>"} for HTML. Internal links boost SEO!
        </p>
      </CardContent>
    </Card>
  );
}
