'use client';

import { useState } from 'react';
import ToolsHero from '@/components/tools/ToolsHero';
import EditorToolbar from '@/components/tools/editor/EditorToolbar';
import EditorTextarea from '@/components/tools/editor/EditorTextarea';
import PostPreviewCard from '@/components/tools/PostPreviewCard';
import EditorAnalysis from '@/components/tools/editor/EditorAnalysis';
import { FooterV2 } from '@/components/landingpage/SectionsD';
import NavV2 from '@/components/landingpage/NavV2';
import HowItWorks from '@/components/tools/HowItWorks';
import RelatedTools from '@/components/tools/RelatedTools';
import { applyBold, applyItalic, applyStrikethrough } from '@/lib/utils/textFormatting';
import { applyLayout } from '@/lib/utils/linkedinLayouts';
import { Copy, Check, Monitor, Smartphone } from 'lucide-react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function LinkedInPostEditor() {
    const [text, setText] = useState('');
    const [selectedText, setSelectedText] = useState('');
    const [copied, setCopied] = useState(false);
    const [viewMode, setViewMode] = useState('desktop');
    const [showTemplateDialog, setShowTemplateDialog] = useState(false);
    const [pendingTemplate, setPendingTemplate] = useState(null);

    const handleFormat = (action, value) => {
        if (!selectedText && !['bullets', 'numbers', 'layout'].includes(action)) {
            return;
        }

        const textarea = document.querySelector('textarea');
        if (!textarea) return;

        // Check if selection still matches selectedText state (safeguard)
        const currentSelection = text.substring(textarea.selectionStart, textarea.selectionEnd);
        if (!['bullets', 'numbers', 'layout'].includes(action) && currentSelection !== selectedText) {
            return;
        }

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;

        let newText = text;

        switch (action) {
            case 'bold':
                const boldText = applyBold(text.substring(start, end));
                newText = text.substring(0, start) + boldText + text.substring(end);
                break;

            case 'italic':
                const italicText = applyItalic(text.substring(start, end));
                newText = text.substring(0, start) + italicText + text.substring(end);
                break;

            case 'strikethrough':
                const strikeText = applyStrikethrough(text.substring(start, end));
                newText = text.substring(0, start) + strikeText + text.substring(end);
                break;

            case 'bullets':
                const lines = text.split('\n');
                // Find which line the cursor is on
                const upToCursor = text.substring(0, start);
                const lineIndex = upToCursor.split('\n').length - 1;

                if (lines[lineIndex]) {
                    lines[lineIndex] = '• ' + lines[lineIndex];
                    newText = lines.join('\n');
                }
                break;

            case 'numbers':
                const numberedLines = text.split('\n');
                const numLineIndex = text.substring(0, start).split('\n').length - 1;

                if (numberedLines[numLineIndex]) {
                    numberedLines[numLineIndex] = '1. ' + numberedLines[numLineIndex];
                    newText = numberedLines.join('\n');
                }
                break;

            case 'layout':
                if (value) {
                    // If text is empty, just set it
                    if (!text.trim()) {
                        const layoutText = applyLayout(value);
                        newText = layoutText;
                    } else {
                        // Show dialog to confirm overwrite if text exists
                        setPendingTemplate(value);
                        setShowTemplateDialog(true);
                        return; // Exit early, don't update text yet
                    }
                }
                break;
        }

        setText(newText);

        // restore selection logic would be complex here due to length changes of unicode, 
        // so we just focus back for now
        setTimeout(() => {
            textarea.focus();
        }, 0);
    };

    const handleInsertEmoji = (emoji) => {
        const textarea = document.querySelector('textarea');
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;

        const newText = text.substring(0, start) + emoji + text.substring(end);
        setText(newText);

        // Set cursor after emoji
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + emoji.length, start + emoji.length);
        }, 0);
    };

    const handleCopy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleClear = () => {
        if (text) {
            setText('');
            setSelectedText('');
        }
    };

    const handleTemplateConfirm = () => {
        if (pendingTemplate) {
            const layoutText = applyLayout(pendingTemplate);
            setText(layoutText);
            setPendingTemplate(null);
        }
        setShowTemplateDialog(false);
    };

    const handleTemplateCancel = () => {
        setPendingTemplate(null);
        setShowTemplateDialog(false);
    };

    const howItWorksSteps = [
        { step: 1, title: "Write & Format", description: "Type your post and use the toolbar to add bold, italic, and lists." },
        { step: 2, title: "Check Analysis", description: "Get real-time feedback on length, hooks, and hashtags." },
        { step: 3, title: "Preview & Copy", description: "See how it looks on mobile/desktop, then copy to LinkedIn." },
    ];

    return (
        <>
            <NavV2 />

            <main className="min-h-screen bg-background">
                <ToolsHero
                    badge="Free Forever"
                    title="LinkedIn Post Editor"
                    description="Create perfectly formatted LinkedIn posts with bold, italic, and stylish text. Real-time preview shows exactly how your post will look."
                />

                <section className="max-w-7xl mx-auto px-4 py-12">
                    {/* Main Editor Layout */}
                    <div className="grid lg:grid-cols-2 gap-8 mb-12">
                        {/* Left: Editor Panel */}
                        <div className="flex flex-col gap-4">
                            <div
                                className="overflow-hidden flex flex-col min-h-[500px]"
                                style={{
                                    background: "#fff",
                                    border: "1px solid rgba(15,20,26,0.08)",
                                    borderRadius: 20,
                                    boxShadow: "0 18px 50px -36px rgba(0,102,178,0.35)",
                                }}
                            >
                                <EditorToolbar
                                    onFormat={handleFormat}
                                    onInsertEmoji={handleInsertEmoji}
                                    onClear={handleClear}
                                    selectedText={selectedText}
                                />

                                <EditorTextarea
                                    value={text}
                                    onChange={setText}
                                    onSelectionChange={setSelectedText}
                                />

        
                            </div>

                            <EditorAnalysis text={text} />
                        </div>

                        {/* Right: Preview Panel */}
                        <div className="flex flex-col gap-4">
                            <div className="tv2-panel-soft h-full">
                                <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
                                    <div>
                                        <div className="tv2-eyebrow">Live preview</div>
                                        <h3 className="tv2-title mt-2">As it lands on the feed</h3>
                                    </div>
                                    <div className="tv2-seg">
                                        <button
                                            type="button"
                                            onClick={() => setViewMode("desktop")}
                                            className="tv2-seg-item"
                                            data-active={viewMode === "desktop"}
                                        >
                                            <Monitor className="w-4 h-4" />
                                            <span className="hidden sm:inline">Desktop</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setViewMode("mobile")}
                                            className="tv2-seg-item"
                                            data-active={viewMode === "mobile"}
                                        >
                                            <Smartphone className="w-4 h-4" />
                                            <span className="hidden sm:inline">Mobile</span>
                                        </button>
                                    </div>
                                </div>

                                {text.trim() ? (
                                    <PostPreviewCard
                                        text={text}
                                        userName="LinkAssist"
                                        userHeadline="linkassist.ai"
                                        viewMode={viewMode}
                                    />
                                ) : (
                                    <div
                                        className="flex flex-col items-center justify-center text-center"
                                        style={{
                                            background: "#fff",
                                            border: "1px dashed rgba(15,20,26,0.18)",
                                            borderRadius: 16,
                                            padding: "64px 24px",
                                        }}
                                    >
                                        <p style={{ font: "600 15px/1.3 var(--font-sans-brand), sans-serif", color: "#0F141A" }}>
                                            Your preview will appear here
                                        </p>
                                        <p className="tv2-sub mt-2">
                                            Start writing in the editor to see it come to life.
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div
                                style={{
                                    background: "#E5F1FB",
                                    border: "1px solid rgba(10,102,194,0.18)",
                                    borderRadius: 16,
                                    padding: "18px 20px",
                                }}
                            >
                                <h4 style={{ font: "700 13.5px/1.3 var(--font-sans-brand), sans-serif", color: "#003060" }}>
                                    Why format your posts?
                                </h4>
                                <p
                                    className="mt-2"
                                    style={{ font: "400 13px/1.55 var(--font-sans-brand), sans-serif", color: "#0F141A" }}
                                >
                                    Formatted posts with <strong>bold text</strong> and bullet points stop the scroll and are easier to read.
                                    They typically get 2-3x more engagement than plain text blocks.
                                </p>
                            </div>
                        </div>
                    </div>

                    <HowItWorks steps={howItWorksSteps} />
                    <RelatedTools currentTool="linkedin-post-editor" />
                </section>
            </main>

            <FooterV2 />

            {/* Template Replacement Confirmation Dialog */}
            <AlertDialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Replace current text?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will replace all your current text with the selected template. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={handleTemplateCancel}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleTemplateConfirm}>Replace</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
