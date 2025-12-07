"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Upload, 
  Search, 
  Image as ImageIcon, 
  Copy, 
  Check,
  Loader2,
  X
} from "lucide-react";
import { toast } from "sonner";

export default function MediaPage() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const res = await fetch("/api/media");
      if (res.ok) {
        const data = await res.json();
        setMedia(data);
      }
    } catch (error) {
      console.error("Failed to fetch media:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    
    for (const file of files) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        
        const res = await fetch("/api/media/upload", {
          method: "POST",
          body: formData,
        });
        
        if (!res.ok) throw new Error("Upload failed");
        
        const newMedia = await res.json();
        setMedia(prev => [newMedia, ...prev]);
        toast.success(`Uploaded ${file.name}`);
      } catch (error) {
        toast.error(`Failed to upload ${file.name}`);
      }
    }
    
    setUploading(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success("URL copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredMedia = media.filter(item =>
    item.filename?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Media Library</h1>
          <p className="text-zinc-400 mt-1">Manage your uploaded files</p>
        </div>
        <div>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
          >
            {uploading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Upload className="mr-2 h-4 w-4" />
            )}
            Upload Files
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <Input
              placeholder="Search files..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-zinc-800 border-zinc-700 text-white"
            />
          </div>
        </CardContent>
      </Card>

      {/* Media Grid */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="pt-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">
              <ImageIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>{search ? "No files found" : "No files uploaded yet"}</p>
              <p className="text-sm mt-2">Upload files to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredMedia.map((item) => (
                <div
                  key={item._id || item.id}
                  onClick={() => setSelectedMedia(item)}
                  className="aspect-square rounded-lg overflow-hidden bg-zinc-800 cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
                >
                  {item.mimeType?.startsWith('image/') ? (
                    <img
                      src={item.url}
                      alt={item.alt || item.filename}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="h-8 w-8 text-zinc-500" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Media Detail Dialog */}
      <Dialog open={!!selectedMedia} onOpenChange={() => setSelectedMedia(null)}>
        <DialogContent className="bg-zinc-900 border-zinc-800 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">Media Details</DialogTitle>
          </DialogHeader>
          
          {selectedMedia && (
            <div className="space-y-4">
              {selectedMedia.mimeType?.startsWith('image/') && (
                <div className="rounded-lg overflow-hidden bg-zinc-800">
                  <img
                    src={selectedMedia.url}
                    alt={selectedMedia.alt || selectedMedia.filename}
                    className="w-full max-h-[300px] object-contain"
                  />
                </div>
              )}
              
              <div className="space-y-3">
                <div>
                  <Label className="text-zinc-400 text-xs">Filename</Label>
                  <p className="text-white">{selectedMedia.filename}</p>
                </div>
                
                <div>
                  <Label className="text-zinc-400 text-xs">URL</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      value={selectedMedia.url}
                      readOnly
                      className="bg-zinc-800 border-zinc-700 text-white text-sm"
                    />
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => copyUrl(selectedMedia.url)}
                      className="border-zinc-700 shrink-0"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-zinc-400 text-xs">Size</Label>
                    <p className="text-white text-sm">
                      {selectedMedia.size ? `${(selectedMedia.size / 1024).toFixed(1)} KB` : 'Unknown'}
                    </p>
                  </div>
                  <div>
                    <Label className="text-zinc-400 text-xs">Type</Label>
                    <p className="text-white text-sm">{selectedMedia.mimeType || 'Unknown'}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
