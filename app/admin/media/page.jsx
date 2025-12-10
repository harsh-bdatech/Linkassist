"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  Search, 
  Image as ImageIcon, 
  Copy, 
  Check,
  Loader2,
  X,
  Trash2,
  FileText,
  CloudUpload
} from "lucide-react";
import { toast } from "sonner";

export default function MediaPage() {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showBulkDelete, setShowBulkDelete] = useState(false);
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const dropZoneRef = useRef(null);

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

  const uploadFiles = async (files) => {
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadingFiles(Array.from(files).map(f => ({ name: f.name, status: 'pending' })));
    
    const totalFiles = files.length;
    let completed = 0;
    
    for (const file of files) {
      try {
        setUploadingFiles(prev => 
          prev.map(f => f.name === file.name ? { ...f, status: 'uploading' } : f)
        );
        
        const formData = new FormData();
        formData.append("file", file);
        
        const res = await fetch("/api/media/upload", {
          method: "POST",
          body: formData,
        });
        
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error || "Upload failed");
        }
        
        const newMedia = await res.json();
        setMedia(prev => [newMedia, ...prev]);
        
        setUploadingFiles(prev => 
          prev.map(f => f.name === file.name ? { ...f, status: 'complete' } : f)
        );
        
        completed++;
        setUploadProgress(Math.round((completed / totalFiles) * 100));
        
      } catch (error) {
        toast.error(`Failed to upload ${file.name}: ${error.message}`);
        setUploadingFiles(prev => 
          prev.map(f => f.name === file.name ? { ...f, status: 'error' } : f)
        );
        completed++;
        setUploadProgress(Math.round((completed / totalFiles) * 100));
      }
    }
    
    setUploading(false);
    setUploadProgress(0);
    setUploadingFiles([]);
    toast.success(`Uploaded ${completed} file${completed !== 1 ? 's' : ''}`);
    
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUpload = async (e) => {
    const files = e.target.files;
    await uploadFiles(files);
  };

  // Drag and Drop handlers
  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    // Only set dragging to false if we're leaving the drop zone completely
    if (e.target === dropZoneRef.current) {
      setIsDragging(false);
    }
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      await uploadFiles(files);
    }
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/media/${id}`, {
        method: "DELETE",
      });
      
      if (res.ok) {
        setMedia(prev => prev.filter(m => m._id !== id && m.id !== id));
        setSelectedMedia(null);
        toast.success("File deleted");
      } else {
        toast.error("Failed to delete file");
      }
    } catch (error) {
      toast.error("Failed to delete file");
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    
    setBulkDeleting(true);
    
    try {
      const results = await Promise.all(
        selectedIds.map(id =>
          fetch(`/api/media/${id}`, { method: "DELETE" })
        )
      );
      
      const successCount = results.filter(r => r.ok).length;
      
      if (successCount > 0) {
        setMedia(prev => prev.filter(m => !selectedIds.includes(m._id) && !selectedIds.includes(m.id)));
        toast.success(`Deleted ${successCount} file${successCount !== 1 ? 's' : ''}`);
      }
      
      if (successCount < selectedIds.length) {
        toast.error(`Failed to delete ${selectedIds.length - successCount} files`);
      }
      
      setSelectedIds([]);
    } catch (error) {
      toast.error("Failed to delete files");
    } finally {
      setBulkDeleting(false);
      setShowBulkDelete(false);
    }
  };

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(prev => prev.filter(i => i !== id));
    } else {
      setSelectedIds(prev => [...prev, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredMedia.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredMedia.map(m => m._id || m.id));
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success("URL copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'Unknown';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const filteredMedia = media.filter(item => {
    const matchesSearch = item.filename?.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || 
      (typeFilter === "images" && item.mimeType?.startsWith('image/')) ||
      (typeFilter === "documents" && item.mimeType?.includes('pdf'));
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Media Library</h1>
          <p className="text-muted-foreground mt-1">
            {media.length} files • {selectedIds.length > 0 ? `${selectedIds.length} selected` : 'Manage your uploads'}
          </p>
        </div>
        <div className="flex gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,.pdf"
            className="hidden"
            onChange={handleUpload}
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white"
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

      {/* Drag & Drop Zone */}
      <div
        ref={dropZoneRef}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
          isDragging 
            ? 'border-blue-500 bg-blue-500/10' 
            : 'border-muted-foreground/25 hover:border-muted-foreground/50'
        }`}
      >
        <CloudUpload className={`h-12 w-12 mx-auto mb-4 ${isDragging ? 'text-blue-500' : 'text-muted-foreground'}`} />
        <p className={`text-lg font-medium ${isDragging ? 'text-blue-500' : 'text-muted-foreground'}`}>
          {isDragging ? 'Drop files here to upload' : 'Drag & drop files here'}
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          or click the button above to select files
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          Supports: JPEG, PNG, GIF, WebP, AVIF, SVG, PDF (Max 10MB)
        </p>
        
        {/* Upload Progress */}
        {uploading && (
          <div className="mt-4 space-y-2">
            <Progress value={uploadProgress} className="h-2" />
            <p className="text-sm text-muted-foreground">
              Uploading... {uploadProgress}%
            </p>
            <div className="max-h-32 overflow-y-auto text-left text-xs space-y-1">
              {uploadingFiles.map((f, i) => (
                <div key={i} className="flex items-center gap-2">
                  {f.status === 'uploading' && <Loader2 className="h-3 w-3 animate-spin text-blue-500" />}
                  {f.status === 'complete' && <Check className="h-3 w-3 text-green-500" />}
                  {f.status === 'error' && <X className="h-3 w-3 text-red-500" />}
                  {f.status === 'pending' && <div className="h-3 w-3 rounded-full bg-muted" />}
                  <span className={f.status === 'error' ? 'text-red-500' : ''}>{f.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Filters & Bulk Actions */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search files..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Type Filter */}
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Files</SelectItem>
                <SelectItem value="images">Images</SelectItem>
                <SelectItem value="documents">Documents</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {/* Bulk Actions */}
          {selectedIds.length > 0 && (
            <div className="mt-4 flex items-center gap-4 p-3 bg-muted rounded-lg">
              <Checkbox
                checked={selectedIds.length === filteredMedia.length}
                onCheckedChange={toggleSelectAll}
              />
              <span className="text-sm font-medium">
                {selectedIds.length} selected
              </span>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => setShowBulkDelete(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Selected
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedIds([])}
              >
                Clear Selection
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Media Grid */}
      <Card>
        <CardContent className="pt-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <ImageIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>{search || typeFilter !== 'all' ? "No files found" : "No files uploaded yet"}</p>
              <p className="text-sm mt-2">Upload files to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredMedia.map((item) => {
                const id = item._id || item.id;
                const isSelected = selectedIds.includes(id);
                
                return (
                  <div
                    key={id}
                    className={`relative aspect-square rounded-lg overflow-hidden bg-muted cursor-pointer transition-all group ${
                      isSelected ? 'ring-2 ring-blue-500' : 'hover:ring-2 hover:ring-blue-500/50'
                    }`}
                  >
                    {/* Checkbox */}
                    <div 
                      className={`absolute top-2 left-2 z-10 transition-opacity ${
                        isSelected || selectedIds.length > 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSelect(id);
                      }}
                    >
                      <Checkbox
                        checked={isSelected}
                        className="bg-background/80 backdrop-blur"
                      />
                    </div>
                    
                    {/* Image/File */}
                    <div onClick={() => setSelectedMedia(item)} className="w-full h-full">
                      {item.mimeType?.startsWith('image/') ? (
                        <img
                          src={item.url}
                          alt={item.alt || item.filename}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center">
                          <FileText className="h-8 w-8 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground mt-2 truncate max-w-full px-2">
                            {item.filename}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    {/* Overlay with filename */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-xs text-white truncate">{item.filename}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Media Detail Dialog */}
      <Dialog open={!!selectedMedia} onOpenChange={() => setSelectedMedia(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Media Details</DialogTitle>
          </DialogHeader>
          
          {selectedMedia && (
            <div className="space-y-4">
              {selectedMedia.mimeType?.startsWith('image/') && (
                <div className="rounded-lg overflow-hidden bg-muted">
                  <img
                    src={selectedMedia.url}
                    alt={selectedMedia.alt || selectedMedia.filename}
                    className="w-full max-h-[300px] object-contain"
                  />
                </div>
              )}
              
              <div className="space-y-3">
                <div>
                  <Label className="text-muted-foreground text-xs">Filename</Label>
                  <p>{selectedMedia.filename}</p>
                </div>
                
                <div>
                  <Label className="text-muted-foreground text-xs">URL</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      value={selectedMedia.url}
                      readOnly
                      className="text-sm"
                    />
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={() => copyUrl(selectedMedia.url)}
                      className="shrink-0"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-muted-foreground text-xs">Size</Label>
                    <p className="text-sm">{formatFileSize(selectedMedia.size)}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-xs">Type</Label>
                    <p className="text-sm">{selectedMedia.mimeType || 'Unknown'}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-xs">Uploaded</Label>
                    <p className="text-sm">
                      {selectedMedia.createdAt 
                        ? new Date(selectedMedia.createdAt).toLocaleDateString()
                        : 'Unknown'}
                    </p>
                  </div>
                </div>
                
                <div className="flex justify-end pt-4 border-t">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(selectedMedia._id || selectedMedia.id)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete File
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Bulk Delete Confirmation */}
      <AlertDialog open={showBulkDelete} onOpenChange={setShowBulkDelete}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {selectedIds.length} Files</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {selectedIds.length} files? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBulkDelete}
              disabled={bulkDeleting}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {bulkDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                `Delete ${selectedIds.length} Files`
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
