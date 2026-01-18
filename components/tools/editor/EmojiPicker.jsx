// components/tools/editor/EmojiPicker.jsx
'use client';

import { useEffect, useRef } from 'react';

const EMOJI_CATEGORIES = {
    'Reactions': ['👍', '❤️', '🔥', '💯', '✨', '🎉', '💪', '🙌', '👏', '🚀'],
    'People': ['😊', '😂', '🤔', '😎', '🤝', '👋', '💡', '🎯', '⚡', '✅'],
    'Business': ['💼', '📊', '📈', '💰', '🏆', '📱', '💻', '📝', '🎓', '🔧'],
    'Symbols': ['➡️', '✔️', '❌', '⭐', '🔴', '🔵', '⚠️', '📌', '🔗', '📍'],
};

export default function EmojiPicker({ onSelect, onClose }) {
    const pickerRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (pickerRef.current && !pickerRef.current.contains(e.target)) {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    return (
        <div
            ref={pickerRef}
            className="absolute top-full mt-2 left-0 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 z-50 w-80"
        >
            <div className="space-y-3 max-h-64 overflow-y-auto">
                {Object.entries(EMOJI_CATEGORIES).map(([category, emojis]) => (
                    <div key={category}>
                        <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">{category}</h4>
                        <div className="grid grid-cols-10 gap-1">
                            {emojis.map((emoji) => (
                                <button
                                    key={emoji}
                                    onClick={() => {
                                        onSelect(emoji);
                                        onClose();
                                    }}
                                    className="text-xl hover:bg-gray-100 dark:hover:bg-gray-700 rounded p-1 transition-colors"
                                    title={emoji}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
