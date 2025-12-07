"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Plus, 
  Trash2, 
  Pencil,
  ArrowLeftRight,
  Loader2
} from "lucide-react";
import { toast } from "sonner";

export default function RedirectsPage() {
  const [redirects, setRedirects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Form state
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [type, setType] = useState("301");
  const [active, setActive] = useState(true);

  useEffect(() => {
    fetchRedirects();
  }, []);

  const fetchRedirects = async () => {
    try {
      const res = await fetch("/api/redirects");
      if (res.ok) {
        const data = await res.json();
        setRedirects(data);
      }
    } catch (error) {
      console.error("Failed to fetch redirects:", error);
    } finally {
      setLoading(false);
    }
  };

  const openDialog = (redirect = null) => {
    if (redirect) {
      setEditingId(redirect._id);
      setFrom(redirect.from);
      setTo(redirect.to);
      setType(redirect.type.toString());
      setActive(redirect.active);
    } else {
      setEditingId(null);
      setFrom("");
      setTo("");
      setType("301");
      setActive(true);
    }
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    if (!from || !to) {
      toast.error("Please fill in all fields");
      return;
    }

    setSaving(true);
    try {
      const method = editingId ? "PUT" : "POST";
      const url = editingId ? `/api/redirects/${editingId}` : "/api/redirects";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from, to, type: parseInt(type), active }),
      });
      
      if (res.ok) {
        toast.success(editingId ? "Redirect updated!" : "Redirect created!");
        setIsDialogOpen(false);
        fetchRedirects();
      } else {
        const error = await res.json();
        toast.error(error.error || "Failed to save redirect");
      }
    } catch (error) {
      toast.error("Failed to save redirect");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this redirect?")) return;
    
    try {
      const res = await fetch(`/api/redirects/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("Redirect deleted");
        setRedirects(redirects.filter(r => r._id !== id));
      }
    } catch (error) {
      toast.error("Failed to delete redirect");
    }
  };

  const toggleActive = async (redirect) => {
    try {
      await fetch(`/api/redirects/${redirect._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...redirect, active: !redirect.active }),
      });
      setRedirects(redirects.map(r => 
        r._id === redirect._id ? { ...r, active: !r.active } : r
      ));
    } catch (error) {
      toast.error("Failed to update redirect");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">URL Redirects</h1>
          <p className="text-zinc-400 mt-1">Manage 301/302 redirects for your site</p>
        </div>
        <Button
          onClick={() => openDialog()}
          className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Redirect
        </Button>
      </div>

      {/* Redirects Table */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
            </div>
          ) : redirects.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">
              <ArrowLeftRight className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No redirects yet</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-zinc-800 hover:bg-transparent">
                  <TableHead className="text-zinc-400">From</TableHead>
                  <TableHead className="text-zinc-400">To</TableHead>
                  <TableHead className="text-zinc-400">Type</TableHead>
                  <TableHead className="text-zinc-400">Active</TableHead>
                  <TableHead className="text-zinc-400 w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {redirects.map((redirect) => (
                  <TableRow key={redirect._id} className="border-zinc-800 hover:bg-zinc-800/50">
                    <TableCell className="font-mono text-sm text-white">{redirect.from}</TableCell>
                    <TableCell className="font-mono text-sm text-zinc-400">{redirect.to}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        redirect.type === 301 
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {redirect.type}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={redirect.active}
                        onCheckedChange={() => toggleActive(redirect)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openDialog(redirect)}
                          className="h-8 w-8 text-zinc-400 hover:text-white"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(redirect._id)}
                          className="h-8 w-8 text-zinc-400 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-zinc-900 border-zinc-800">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingId ? "Edit Redirect" : "Add Redirect"}
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-zinc-300">From URL</Label>
              <Input
                value={from}
                onChange={(e) => setFrom(e.target.value)}
                placeholder="/old-page"
                className="bg-zinc-800 border-zinc-700 text-white font-mono"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="text-zinc-300">To URL</Label>
              <Input
                value={to}
                onChange={(e) => setTo(e.target.value)}
                placeholder="/new-page or https://..."
                className="bg-zinc-800 border-zinc-700 text-white font-mono"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-zinc-300">Redirect Type</Label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="301">301 (Permanent)</SelectItem>
                    <SelectItem value="302">302 (Temporary)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label className="text-zinc-300">Status</Label>
                <div className="flex items-center gap-2 h-10">
                  <Switch checked={active} onCheckedChange={setActive} />
                  <span className="text-sm text-zinc-400">{active ? "Active" : "Inactive"}</span>
                </div>
              </div>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="border-zinc-700">
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving} className="bg-blue-600 hover:bg-blue-700">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
