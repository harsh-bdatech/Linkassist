import { Button } from "@/components/ui/button";
import Link from "next/link";

export function NewsletterCTA() {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="max-w">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-100 md:text-4xl">
              Transform how your organization operates with{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                LinkAssist
              </span>
            </h2>
            <div className="flex gap-3 justify-center">
              <Link href="/pricing">
                <Button className="bg-blue-600 text-white hover:bg-blue-700">
                  See pricing
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 bg-transparent"
                >
                  Contact sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
