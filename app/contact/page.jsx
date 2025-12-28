import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { Badge } from "@/components/ui/badge";
import ClientLayout from "@/components/ClientLayout";

export const metadata = {
  title: "Contact LinkAssist - Talk to Sales or Support",
  description:
    "Reach Sales, Support, or Partnerships. We'll help you evaluate LinkAssist, pricing, onboarding, and more.",
};

export default function ContactPage() {
  return (
    <ClientLayout>
      <main className="bg-white">
        {/* Contact options (3 cards) */}
        <section
          id="channels"
          className="mx-auto max-w-6xl px-4 py-10 md:py-14"
        >
          <div className="mb-8 text-center">
            <Badge
              variant="outline"
              className="text-[#0077B5] border-[#0077B5]"
            >
              Channels
            </Badge>
            <h2 className="mt-3 text-2xl font-bold text-zinc-900 md:text-3xl">
              How we can help
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-zinc-600">
              Choose the track that fits best. We typically respond within 1–2
              business days.
            </p>
          </div>
        </section>

        {/* Form + helpful sidebar */}
        <section id="contact-form" className="mx-auto max-w-6xl px-4 pb-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-5">
            <div className="md:col-span-3">
              <ContactForm />
            </div>
            <aside className="space-y-6 md:col-span-2">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-zinc-900">
                  Address:
                </h3>
                <div className="mt-4 space-y-2 text-sm">
                  B-233, 2nd Floor, Pacific Business Park, Sahibabad, Ghaziabad,
                  UP- 201306
                </div>
                <p className="mt-4 text-xs text-zinc-500">
                  support@linkassist.ai
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-zinc-900">
                  Support hours
                </h3>
                <p className="mt-2 text-sm text-zinc-600">
                  Mon–Fri, 9:00–18:00 IST
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </ClientLayout>
  );
}
