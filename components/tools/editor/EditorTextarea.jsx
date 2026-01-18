// components/tools/editor/EditorTextarea.jsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { applyBold, applyItalic, applyStrikethrough } from '@/lib/utils/textFormatting';
import { Textarea } from '@/components/ui/textarea';

export default function EditorTextarea({
    value,
    onChange,
    onSelectionChange
}) {
    const textareaRef = useRef(null);
    const [charCount, setCharCount] = useState(0);
    const [lineCount, setLineCount] = useState(1);

    useEffect(() => {
        setCharCount(value.length);
        setLineCount(value ? value.split('\n').length : 1);
    }, [value]);

    // Expose ref logic to parent via custom event or just trust parent uses selection change
    // In a real app we might forwardRef, but here we'll keep it simple

    const handleKeyDown = (e) => {
        // Keyboard shortcuts
        if (e.ctrlKey || e.metaKey) {
            if (e.key === 'b') {
                e.preventDefault();
                applyFormatToSelection('bold');
            } else if (e.key === 'i') {
                e.preventDefault();
                applyFormatToSelection('italic');
            }
        }
    };

    const applyFormatToSelection = (format) => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = value.substring(start, end);

        if (!selectedText) return;

        let formatted;
        switch (format) {
            case 'bold':
                formatted = applyBold(selectedText);
                break;
            case 'italic':
                formatted = applyItalic(selectedText);
                break;
            case 'strikethrough':
                formatted = applyStrikethrough(selectedText);
                break;
            default:
                return;
        }

        const newValue = value.substring(0, start) + formatted + value.substring(end);
        onChange(newValue);

        // Restore selection
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start, start + formatted.length);
        }, 0);
    };

    const handleSelect = () => {
        const textarea = textareaRef.current;
        if (!textarea) return;
        const selectedText = value.substring(textarea.selectionStart, textarea.selectionEnd);
        onSelectionChange(selectedText);
    };

    return (
        <div className="relative flex-1 flex flex-col min-h-[400px]">
            <Textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                onSelect={handleSelect}
                onClick={handleSelect}
                onKeyUp={handleSelect}
                placeholder={'Write here...\n\n✨ Pro tip: Select text and use toolbar to format\n📝 Press Ctrl+B for bold, Ctrl+I for italic'}
                className="flex-1 w-full p-4 border-0 focus-visible:ring-0 resize-none font-sans text-base text-gray-900 dark:text-gray-100 bg-white dark:bg-gray-900 rounded-t-none"
                maxLength={3000}
                spellCheck
            />

            <div className="border-t border-gray-200 dark:border-gray-700 px-4 py-2 bg-gray-50 dark:bg-gray-800 flex items-center justify-between text-sm">
                <span className={`${charCount > 2800 ? 'text-orange-600 dark:text-orange-400 font-semibold' : 'text-gray-600 dark:text-gray-400'}`}>
                    {charCount.toLocaleString()} / 3,000 characters
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                    {lineCount} {lineCount === 1 ? 'line' : 'lines'}
                </span>
            </div>
        </div>
    );
}
