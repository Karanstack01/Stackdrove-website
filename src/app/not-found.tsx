import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75svh] items-center justify-center bg-[#E9F0E9] px-5 pb-20 pt-32">
      <div className="max-w-lg glass-light rounded-2xl p-8 text-center shadow-xs sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[#242B27] text-[#FFFFFF]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-heading mt-5 text-xs font-bold tracking-[0.2em] text-[#263F35] uppercase">
          404 · Page Not Found
        </p>
        <h1 className="font-heading mt-2 text-2xl font-bold text-[#242B27] sm:text-3xl">
          This route doesn&apos;t exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4E5A53]">
          The page you&apos;re looking for may have moved or been mistyped. Head
          back to the homepage or explore the Systems Portfolio.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#242B27] px-5 py-2.5 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:bg-[#263F35]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/systems"
            className="inline-flex items-center justify-center rounded-md border border-[#242B27]/20 px-5 py-2.5 text-xs font-bold tracking-wide text-[#242B27] uppercase hover:bg-[#E9F0E9]"
          >
            Explore Systems
          </Link>
        </div>
      </div>
    </section>
  );
}
