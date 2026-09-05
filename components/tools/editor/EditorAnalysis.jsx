// components/tools/editor/EditorAnalysis.jsx
'use client';

import { AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function EditorAnalysis({ text }) {
    const analysis = analyzePost(text);

    return (
        <div className="tv2-panel mt-4">
            <div className="tv2-eyebrow">Analysis</div>
            <h3 className="tv2-title mt-2 mb-5">Post analysis</h3>
            <div className="space-y-4">
                {/* Character count status */}
                <AnalysisItem
                    status={analysis.charCount < 2800 ? 'success' : 'warning'}
                    text={`${analysis.charCount} characters ${analysis.charCount > 2800 ? '(approaching limit)' : ''}`}
                />

                {/* Hook check */}
                <AnalysisItem
                    status={analysis.hasGoodHook ? 'success' : 'warning'}
                    text={analysis.hasGoodHook ? 'Good hook (first line)' : 'First line could be stronger'}
                />

                {/* Line breaks */}
                <AnalysisItem
                    status={analysis.hasLineBreaks ? 'success' : 'info'}
                    text={analysis.hasLineBreaks ? 'Good use of line breaks' : 'Consider adding line breaks'}
                />

                {/* Hashtags */}
                <AnalysisItem
                    status={analysis.hashtagStatus}
                    text={`${analysis.hashtagCount} hashtag${analysis.hashtagCount !== 1 ? 's' : ''} ${analysis.hashtagCount === 0 ? '(add 3-5 for reach)' :
                        analysis.hashtagCount > 5 ? '(reduce to 3-5)' :
                            '(good)'
                        }`}
                />

                {/* Emojis */}
                {analysis.emojiCount > 0 && (
                    <AnalysisItem
                        status="success"
                        text={`${analysis.emojiCount} emoji${analysis.emojiCount !== 1 ? 's' : ''} used`}
                    />
                )}

                <div className="space-y-2 pt-2">
                    <div className="flex justify-between">
                        <span style={{ font: "500 12.5px/1 var(--font-sans-brand), sans-serif", color: "#525B66" }}>
                            Readability score
                        </span>
                        <span style={{ font: "700 12.5px/1 var(--font-sans-brand), sans-serif", color: "#0A66C2" }}>
                            {analysis.readabilityScore}/100
                        </span>
                    </div>
                    <Progress value={analysis.readabilityScore} className="h-2" />
                </div>

                {/* Suggestions */}
                {analysis.suggestions.length > 0 && (
                    <div className="pt-2">
                        <div style={{ borderTop: "1px solid rgba(15,20,26,0.08)", margin: "12px 0" }} />
                        <div className="tv2-label">Suggestions</div>
                        <ul className="space-y-2" style={{ listStyle: "none", padding: 0 }}>
                            {analysis.suggestions.map((suggestion, i) => (
                                <li
                                    key={i}
                                    className="flex items-start gap-2"
                                    style={{ font: "400 13px/1.5 var(--font-sans-brand), sans-serif", color: "#525B66" }}
                                >
                                    <span style={{ color: "#0A66C2", marginTop: 1 }}>→</span>
                                    {suggestion}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

function AnalysisItem({ status, text }) {
    const variants = {
        success: 'default', // Using default/primary for success or maybe 'outline' with color classes? ShadCN badges are limited in color by default.
        warning: 'destructive', // Close enough for warning
        info: 'secondary',
    };

    // Mapping custom status to badge variants can be tricky with default ShadCN.
    // Let's stick to icons + text layout but maybe make it cleaner, or use Badge for the status icon?
    // Actually, the previous icon approach was good. Let's keep icons but wrap in a nice flex row.

    const icons = {
        success: <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-500" />,
        warning: <AlertTriangle className="w-4 h-4 text-orange-600 dark:text-orange-500" />,
        info: <AlertCircle className="w-4 h-4 text-blue-600 dark:text-blue-500" />,
    };

    return (
        <div className="flex items-center gap-2">
            {icons[status] || icons.info}
            <span style={{ font: "400 13.5px/1.4 var(--font-sans-brand), sans-serif", color: "#0F141A" }}>{text}</span>
        </div>
    );
}

// Analysis logic
function analyzePost(text) {
    if (!text) return {
        charCount: 0,
        hasGoodHook: false,
        hasLineBreaks: false,
        hashtagCount: 0,
        hashtagStatus: 'info',
        emojiCount: 0,
        readabilityScore: 0,
        suggestions: []
    };

    const lines = text.split('\n').filter(line => line.trim());
    const firstLine = lines[0] || '';
    const hashtagCount = (text.match(/#\w+/g) || []).length;
    const emojiCount = (text.match(/[\u{1F300}-\u{1F9FF}]/gu) || []).length;

    const suggestions = [];

    // Hook analysis
    const hasGoodHook = firstLine.length > 10 && firstLine.length < 150;
    if (!hasGoodHook && text.length > 0) {
        suggestions.push('Start with a compelling hook (10-150 chars)');
    }

    // Line breaks
    const hasLineBreaks = lines.length >= 3;
    if (!hasLineBreaks && text.length > 200) {
        suggestions.push('Break text into paragraphs (2-3 line breaks)');
    }

    // Hashtags
    let hashtagStatus = 'success';
    if (hashtagCount === 0) {
        hashtagStatus = 'info';
        suggestions.push('Add 3-5 relevant hashtags for better reach');
    } else if (hashtagCount > 5) {
        hashtagStatus = 'warning';
        suggestions.push('Reduce hashtags to 3-5 (too many looks spammy)');
    }

    // Readability (simple calculation)
    const avgLineLength = text.length / Math.max(lines.length, 1);
    const readabilityScore = Math.min(100, Math.round(
        100 - (avgLineLength / 3) + (hasLineBreaks ? 20 : 0) + (emojiCount * 2)
    ));

    return {
        charCount: text.length,
        hasGoodHook,
        hasLineBreaks,
        hashtagCount,
        hashtagStatus,
        emojiCount,
        readabilityScore,
        suggestions,
    };
}
