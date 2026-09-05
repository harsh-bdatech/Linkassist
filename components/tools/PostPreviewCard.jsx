"use client";

import { useState } from "react";
import { Copy, Check, ThumbsUp, MessageCircle, Repeat2, Send, MoreHorizontal, Globe, ChevronUp, X, Heart, Lightbulb } from "lucide-react";
import { APP_URL } from "@/lib/redirect";

export default function PostPreviewCard({
  text,
  userName = "LinkAssist",
  userHeadline = "linkassist.ai",
  imageUrl = null,
  viewMode = "desktop"
}) {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Calculate visible lines (LinkedIn shows ~3 lines before "see more")
  const lines = text.split("\n");
  const visibleText = lines.slice(0, 3).join("\n");
  const isTruncated = lines.length > 3 || visibleText.length > 210;
  const truncatedText = visibleText.slice(0, 210);
  const displayText = isExpanded ? text : (isTruncated ? truncatedText : text);

  const isMobile = viewMode === "mobile";

  // Format text with clickable hashtags and links
  const formatText = (content) => {
    // Split by hashtags and URLs
    const parts = content.split(/(#\w+|https?:\/\/[^\s]+)/g);
    return parts.map((part, index) => {
      if (part.startsWith('#')) {
        return (
          <span key={index} className="text-[#0A66C2] hover:underline cursor-pointer font-medium">
            {part}
          </span>
        );
      }
      if (part.startsWith('http')) {
        return (
          <span key={index} className="text-[#0A66C2] hover:underline cursor-pointer">
            {part}
          </span>
        );
      }
      return part;
    });
  };

  return (
    <div className={`${isMobile ? "max-w-[320px]" : "max-w-[555px]"} mx-auto`}>
      {/* LinkedIn Post Card */}
      <div className="bg-white dark:bg-[#1B1F23] border border-[#E0E0E0] dark:border-[#38434F] rounded-lg shadow-sm overflow-hidden">
        {/* Post Header */}
        <div className="p-3 pb-0 flex items-start gap-2">
          <img
            src="https://pub-75976be09db24c83a91f58a1a2da0acb.r2.dev/uploads/1765609007898-2.png"
            alt={userName}
            className="w-12 h-12 rounded-full flex-shrink-0 ring-2 ring-white dark:ring-[#1B1F23] object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <p className="font-semibold text-[#000000] dark:text-[#FFFFFF] text-sm hover:text-[#0A66C2] hover:underline cursor-pointer">{userName}</p>
              <span className="text-muted-foreground text-sm">• 1st</span>
            </div>
            <p className="text-xs text-[#666666] dark:text-[#FFFFFFB3] line-clamp-1">{userHeadline}</p>
            <div className="flex items-center gap-1 text-xs text-[#666666] dark:text-[#FFFFFFB3] mt-0.5">
              <span>1m</span>
              <span>•</span>
              <Globe className="w-3 h-3" />
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-[#F3F2EF] dark:hover:bg-[#38434F] rounded-full transition-colors">
              <MoreHorizontal className="w-5 h-5 text-[#666666] dark:text-[#FFFFFFB3]" />
            </button>
            <button className="p-2 hover:bg-[#F3F2EF] dark:hover:bg-[#38434F] rounded-full transition-colors">
              <X className="w-5 h-5 text-[#666666] dark:text-[#FFFFFFB3]" />
            </button>
          </div>
        </div>

        {/* Post Content */}
        <div className="px-4 py-3">
          <div className="whitespace-pre-wrap text-[#000000] dark:text-[#FFFFFFE6] text-sm leading-[1.42857] break-words">
            {formatText(displayText)}
            {isTruncated && !isExpanded && (
              <span className="text-[#666666] dark:text-[#FFFFFFB3]">
                ...{" "}
                <button
                  onClick={() => setIsExpanded(true)}
                  className="text-[#666666] dark:text-[#FFFFFFB3] hover:text-[#0A66C2] hover:underline font-medium"
                >
                  see more
                </button>
              </span>
            )}
          </div>
          {isExpanded && isTruncated && (
            <button
              onClick={() => setIsExpanded(false)}
              className="flex items-center gap-1 mt-3 text-[#666666] dark:text-[#FFFFFFB3] hover:text-[#0A66C2] hover:underline text-sm font-medium"
            >
              <ChevronUp className="w-4 h-4" />
              see less
            </button>
          )}
        </div>

        {/* Post Image (if provided) */}
        {imageUrl && (
          <div className="border-t border-[#E0E0E0] dark:border-[#38434F]">
            <img
              src={imageUrl}
              alt="Post visual"
              className="w-full object-cover max-h-[400px]"
            />
          </div>
        )}

        {/* Engagement Stats */}
        <div className="px-4 py-2 flex items-center justify-between text-xs text-[#666666] dark:text-[#FFFFFFB3]">
          <div className="flex items-center gap-1 hover:text-[#0A66C2] hover:underline cursor-pointer">
            <div className="flex -space-x-1">
              {/* LinkedIn reaction icons */}
              <span className="w-[18px] h-[18px] rounded-full flex items-center justify-center bg-[#378FE9] ring-2 ring-white dark:ring-[#1B1F23]">
                <ThumbsUp className="w-2.5 h-2.5 text-white fill-white" />
              </span>
              <span className="w-[18px] h-[18px] rounded-full flex items-center justify-center bg-[#E16745] ring-2 ring-white dark:ring-[#1B1F23]">
                <Heart className="w-2.5 h-2.5 text-white fill-white" />
              </span>
              <span className="w-[18px] h-[18px] rounded-full flex items-center justify-center bg-[#DFA249] ring-2 ring-white dark:ring-[#1B1F23]">
                <Lightbulb className="w-2.5 h-2.5 text-white fill-white" />
              </span>
            </div>
            <span className="ml-1">2.4k</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hover:text-[#0A66C2] hover:underline cursor-pointer">303 comments</span>
            <span>•</span>
            <span className="hover:text-[#0A66C2] hover:underline cursor-pointer">17 repost</span>
          </div>
        </div>

        {/* Divider */}
        <div className="mx-4 border-t border-[#E0E0E0] dark:border-[#38434F]" />

        {/* Action Buttons */}
        <div className="px-2 py-1 flex items-center justify-between">
          {[
            { icon: ThumbsUp, label: "Like" },
            { icon: MessageCircle, label: "Comment" },
            { icon: Repeat2, label: "Repost" },
            { icon: Send, label: "Send" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              className="flex-1 flex items-center justify-center gap-1.5 px-2 py-3 text-[#666666] dark:text-[#FFFFFFB3] hover:bg-[#F3F2EF] dark:hover:bg-[#38434F] rounded-lg transition-colors group"
            >
              <Icon className="w-5 h-5 group-hover:text-[#000000] dark:group-hover:text-white" />
              <span className={`text-xs font-semibold group-hover:text-[#000000] dark:group-hover:text-white ${isMobile ? "hidden" : ""}`}>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={copyToClipboard}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white dark:bg-[#1B1F23] border border-[#0A66C2] text-[#0A66C2] hover:bg-[#0A66C2]/5 rounded-full text-sm font-semibold transition-colors w-full sm:w-auto"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Post
            </>
          )}
        </button>
        <a
          href={APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white rounded-full text-sm font-semibold transition-colors shadow-sm w-full sm:w-auto"
        >
          <Send className="w-4 h-4" />
          Schedule & Post
        </a>
      </div>
    </div>
  );
}
