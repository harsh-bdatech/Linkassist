"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Prashum Lucky",
    role: "Global Director",
    content:
      "LinkAssist saved me hours every week. Now I just create once, and it posts like clockwork.",
    rating: 5,
    avatar: "/testimonials/Prashum lucky.png",
  },
  {
    name: "Atul Kumar ",
    role: "Lead AEM Developer",
    content:
      "I stopped overthinking my content. The ideas and scheduling just work.",
    rating: 5,
    avatar: "/testimonials/Atul Gupta.png",
  },
  {
    name: "Pranav Prathi",
    role: "Associate Architect",
    content:
      "From invisible to consistent - my LinkedIn engagement has doubled.",
    rating: 5,
    avatar: "/testimonials/Pranav Prathi.png",
  },
  {
    name: "Durgesh Tiwary",
    role: "Senior QA Lead",
    content:
      "Feels like I’ve hired a content team. But it's all just LinkAssist.",
    rating: 5,
    avatar: "/testimonials/Durgesh Tiwary.png",
  },
  {
    name: "Shweta",
    role: "Professional",
    content:
      "Finally, a tool that gets my tone right and posts at the right time.",
    rating: 5,
    avatar: "/testimonials/Shweta.png",
  },
  {
    name: "Debasisa Pattanaik",
    role: "Team Lead",
    content:
      "Posting used to be stressful. Now it’s on autopilot - and it works.",
    rating: 5,
    avatar: "/testimonials/Debasisa Pattanaik P.png",
  },
];

const InfiniteMovingTestimonials = ({
  items,
  direction = "left",
  speed = "slow",
  pauseOnHover = true,
  className,
}) => {
  const containerRef = React.useRef(null);
  const scrollerRef = React.useRef(null);
  const [start, setStart] = useState(false);

  // Safety check for items
  if (!items || !Array.isArray(items) || items.length === 0) {
    return null;
  }

  // Add CSS animation keyframes
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes scroll {
        0% {
          transform: translateX(0);
        }
        100% {
          transform: translateX(-50%);
        }
      }
      .animate-scroll {
        animation: scroll var(--animation-duration, 80s) linear infinite var(--animation-direction, forwards);
      }
      .animate-scroll:hover {
        animation-play-state: paused !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Initialize animation after component mounts
  useEffect(() => {
    function addAnimation() {
      if (containerRef.current && scrollerRef.current) {
        const scrollerContent = Array.from(scrollerRef.current.children);

        scrollerContent.forEach((item) => {
          const duplicatedItem = item.cloneNode(true);
          if (scrollerRef.current) {
            scrollerRef.current.appendChild(duplicatedItem);
          }
        });

        getDirection();
        getSpeed();
        setStart(true);
      }
    }

    const getDirection = () => {
      if (containerRef.current) {
        if (direction === "left") {
          containerRef.current.style.setProperty(
            "--animation-direction",
            "forwards"
          );
        } else {
          containerRef.current.style.setProperty(
            "--animation-direction",
            "reverse"
          );
        }
      }
    };

    const getSpeed = () => {
      if (containerRef.current) {
        if (speed === "fast") {
          containerRef.current.style.setProperty("--animation-duration", "20s");
        } else if (speed === "normal") {
          containerRef.current.style.setProperty("--animation-duration", "40s");
        } else {
          containerRef.current.style.setProperty("--animation-duration", "80s");
        }
      }
    };

    addAnimation();
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-6 py-4",
          start && "animate-scroll"
        )}
        style={{
          animationPlayState: pauseOnHover ? "running" : "running",
        }}
        onMouseEnter={() => {
          if (pauseOnHover && scrollerRef.current) {
            scrollerRef.current.style.animationPlayState = "paused";
          }
        }}
        onMouseLeave={() => {
          if (pauseOnHover && scrollerRef.current) {
            scrollerRef.current.style.animationPlayState = "running";
          }
        }}
      >
        {items.map((testimonial, idx) => {
          // Safety check for testimonial properties
          if (!testimonial || typeof testimonial !== "object") {
            return null;
          }

          return (
            <li
              key={`${testimonial.name || "unknown"}-${idx}`}
              className="relative w-[350px] max-w-full shrink-0"
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:scale-105">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="relative w-12 h-12 flex-shrink-0">
                      <Image
                        src={testimonial.avatar || "/testimonials/default.png"}
                        alt={testimonial.name || "User"}
                        fill
                        sizes="48px"
                        className="rounded-full object-cover ring-2 ring-blue-100 dark:ring-blue-900"
                      />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                        {testimonial.name || "Anonymous"}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">
                        {testimonial.role || "User"}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                    &quot;{testimonial.content || "No content available"}&quot;
                  </p>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(testimonial.rating || 0)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center mb-12">
          <Badge variant="outline" className="text-[#0066B2] border-[#0066B2]">
            Success Stories
          </Badge>
          <h2 className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Real results from real users
          </h2>
        </div>

        <InfiniteMovingTestimonials
          items={testimonials}
          direction="right"
          speed="slow"
          pauseOnHover={true}
        />
      </div>
    </section>
  );
}
