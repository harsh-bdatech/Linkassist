"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ImageIcon,
  Video,
  Link,
  MoreVertical,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

export default function PostSchedulingDemo() {
  const [postContent] = useState(
    `💡 Struggling to get consistent results on LinkedIn?<br /> Here's the harsh truth: 90% of professionals are doing LinkedIn completely wrong.<br />They're:<br />❌ Posting randomly without strategy<br />❌ Sending generic connection requests<br />❌ Ignoring their ideal prospects<br />❌ Wasting hours on manual tasks<br /><br />Our clients take a different approach:<br />✅ Data-driven posting schedules<br />✅ Hyper-targeted prospect identification<br />✅ Automated relationship building<br />✅ ROI-focused content strategy<br /><br />Result? 400% increase in qualified conversations within 60 days.<br /><br />Ready to stop wasting time and start seeing results? 🚀<br /><br />#LinkedInStrategy #B2BMarketing #Automation`
  );

  const scheduledPosts = [
    {
      time: "Tomorrow at 9:00 AM",
      content:
        "Just published our latest case study on how we helped XYZ Corp increase their LinkedIn engagement by 300%!",
      type: "Image",
      typeIcon: ImageIcon,
      typeColor: "bg-blue-100 text-blue-800",
    },
    {
      time: "Friday at 1:30 PM",
      content:
        "Excited to announce our new partnership with ABC Inc! Together we'll be bringing innovative solutions to the market.",
      type: "Link",
      typeIcon: Link,
      typeColor: "bg-purple-100 text-purple-800",
    },
    {
      time: "Next Monday at 8:00 AM",
      content:
        "Industry insights: The top 5 trends shaping digital marketing in 2023. What's your take?",
      type: "Video",
      typeIcon: Video,
      typeColor: "bg-green-100 text-green-800",
    },
  ];

  return (
    <div className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <Badge variant="outline" className="text-[#0066B2] border-[#0066B2]">
            Post Scheduling
          </Badge>
          <h2 className="mt-3 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Schedule Your LinkedIn Posts in Advance
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Plan your content strategy weeks or months ahead with our intuitive
            scheduling tool.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Create New Post Panel */}
          <div>
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="p-3 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    Create New Post
                  </h3>
                  <Button variant="ghost" size="sm">
                    <MoreVertical size={16} />
                  </Button>
                </div>
              </div>
              <div className="p-7">
                <div className="mb-4">
                  <Label
                    htmlFor="post-content"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                  >
                    Post Content
                  </Label>
                  <div
                    id="post-content"
                    className="w-full text-sm text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-md p-1 bg-white dark:bg-gray-900 shadow-sm"
                    dangerouslySetInnerHTML={{ __html: postContent }}
                  />
                </div>

                <div className="mb-4">
                  <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Add Media
                  </Label>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2"
                    >
                      <ImageIcon size={16} />
                      Image
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2"
                    >
                      <Video size={16} />
                      Video
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex items-center gap-2"
                    >
                      <Link size={16} />
                      Link
                    </Button>
                  </div>
                </div>

                <div className="mb-4">
                  <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Schedule Time
                  </Label>
                  <div className="flex space-x-2">
                    <Input
                      type="date"
                      className="flex-1"
                      defaultValue={
                        new Date(Date.now() + 86400000)
                          .toISOString()
                          .split("T")[0]
                      } // Tomorrow
                    />
                    <Input
                      type="time"
                      className="flex-1"
                      defaultValue="09:00"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-[#0066B2] to-[#004D8A] hover:from-[#004D8A] hover:to-[#003A70] shadow-md">
                    Schedule Post
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Scheduled Posts Panel */}
          <div>
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
              <div className="p-4 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                  Scheduled Posts
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {scheduledPosts.map((post, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border-l-4 border-[#0066B2]"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Scheduled for{" "}
                            <span className="font-medium text-[#0066B2] border-[#0066B2]">
                              {post.time}
                            </span>
                          </p>
                          <p className="mt-1 text-gray-800 dark:text-gray-200 text-sm leading-relaxed">
                            {post.content.length > 100
                              ? `${post.content.substring(0, 100)}...`
                              : post.content}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm" className="ml-2">
                          <MoreVertical size={16} />
                        </Button>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <Badge
                          variant="secondary"
                          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${post.typeColor}`}
                        >
                          <post.typeIcon size={12} className="mr-1" />
                          {post.type}
                        </Badge>
                        <div className="flex space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs text-blue-600 hover:text-blue-800"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs text-red-600 hover:text-red-800"
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex justify-center">
                  <Button
                    variant="link"
                    className="text-blue-600 hover:text-blue-800 flex items-center"
                  >
                    View All Scheduled Posts
                    <ChevronRight size={16} className="ml-1" />
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">12</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        This Week
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">
                        45
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        This Month
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-600">
                        98%
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Success Rate
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Features */}
        <div className="mt-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                <ImageIcon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Smart Timing
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                AI suggests optimal posting times based on your audience
                engagement patterns
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                <Video className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Bulk Scheduling
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Upload multiple posts at once and schedule them across weeks or
                months
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                <Link className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Auto-Reposting
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Automatically repost your best performing content at strategic
                intervals
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
