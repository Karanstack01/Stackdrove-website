import type { Metadata } from "next";
import { Suspense } from "react";
import { ThankYouDetails } from "@/components/thank-you/ThankYouDetails";

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Confirmation page for StackDrove business inquiries and discovery call requests.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <section className="relative flex min-h-[78svh] items-center justify-center px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <div className="w-full max-w-3xl">
        <Suspense
          fallback={
            <div className="sd-card-face-glow mx-auto max-w-2xl rounded-3xl bg-surface p-10 text-center text-sm text-muted">
              Loading confirmation…
            </div>
          }
        >
          <ThankYouDetails />
        </Suspense>
      </div>
    </section>
  );
}
