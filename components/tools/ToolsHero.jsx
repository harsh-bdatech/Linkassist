"use client";

export default function ToolsHero({ title, description, badge }) {
  return (
    <section className="bg-linear-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900 pt-28 pb-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {badge && (
          <div className="inline-flex items-center gap-2 bg-[#0066B2]/10 text-[#0066B2] dark:bg-[#0066B2]/20 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-[#0066B2] rounded-full animate-pulse"></span>
            {badge}
          </div>
        )}

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6">
          {title}
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
}
