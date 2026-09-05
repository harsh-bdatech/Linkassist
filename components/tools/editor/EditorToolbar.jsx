// components/tools/editor/EditorToolbar.jsx
'use client';

import { Bold, Italic, Strikethrough, List, ListOrdered, Smile, Eraser, Sparkles } from 'lucide-react';
import { useState } from 'react';
import EmojiPicker from './EmojiPicker';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { openAppInNewTab } from '@/lib/redirect';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function EditorToolbar({
    onFormat,
    onInsertEmoji,
    onClear,
    selectedText
}) {
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const formatButtons = [
        {
            icon: Bold,
            label: 'Bold',
            action: 'bold',
            shortcut: 'Ctrl+B',
            disabled: !selectedText
        },
        {
            icon: Italic,
            label: 'Italic',
            action: 'italic',
            shortcut: 'Ctrl+I',
            disabled: !selectedText
        },
        {
            icon: Strikethrough,
            label: 'Strikethrough',
            action: 'strikethrough',
            disabled: !selectedText
        },
        {
            icon: List,
            label: 'Bullet List',
            action: 'bullets',
            disabled: false
        },
        {
            icon: ListOrdered,
            label: 'Numbered List',
            action: 'numbers',
            disabled: false
        },
        {
            icon: Smile,
            label: 'Emoji',
            action: 'emoji',
            disabled: false
        },
    ];

    return (
        <div
            className="p-2 flex items-center gap-1 flex-wrap"
            style={{
                borderBottom: "1px solid rgba(15,20,26,0.08)",
                background: "#F8FBFF",
                color: "#0F141A",
            }}
        >
            <TooltipProvider>
                {formatButtons.map((btn) => (
                    <Tooltip key={btn.action}>
                        <TooltipTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => {
                                    if (btn.action === 'emoji') {
                                        setShowEmojiPicker(!showEmojiPicker);
                                    } else {
                                        onFormat(btn.action);
                                    }
                                }}
                                disabled={btn.disabled}
                                className="h-9 w-9"
                            >
                                <btn.icon className="w-4 h-4" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{btn.label}{btn.shortcut ? ` (${btn.shortcut})` : ''}</p>
                        </TooltipContent>
                    </Tooltip>
                ))}
            </TooltipProvider>

            <Separator orientation="vertical" className="h-6 mx-2" />

            <Select onValueChange={(value) => {
                if (value === 'premium') {
                    openAppInNewTab();
                } else {
                    onFormat('layout', value);
                }
            }}>
                <SelectTrigger className="w-[200px] h-9">
                    <SelectValue placeholder="Layout Templates" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="hook-story-cta">Hook → Story → CTA</SelectItem>
                    <SelectItem value="listicle">Listicle (3-5 points)</SelectItem>
                    <SelectItem value="question">Question Format</SelectItem>
                    <SelectItem value="announcement">Announcement</SelectItem>
                    <SelectItem value="before-after">Before/After Transformation</SelectItem>
                    <div className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 my-1 border-t pt-2">
                        <button
                            onClick={() => openAppInNewTab()}
                            className="flex items-center gap-2 w-full text-left text-primary font-medium"
                        >
                            <Sparkles className="w-4 h-4" />
                            Want Premium Templates?
                        </button>
                    </div>
                </SelectContent>
            </Select>

            <div className="ml-auto">
                <AlertDialog>
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <AlertDialogTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-destructive hover:text-destructive hover:bg-destructive/10 h-9 w-9"
                                    >
                                        <Eraser className="w-4 h-4" />
                                    </Button>
                                </AlertDialogTrigger>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Clear all text</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will permanently delete all content from the editor. This action cannot be undone.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={onClear} className="bg-destructive hover:bg-destructive/90">
                                Clear
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>

            {showEmojiPicker && (
                <EmojiPicker
                    onSelect={onInsertEmoji}
                    onClose={() => setShowEmojiPicker(false)}
                />
            )}
        </div>
    );
}
