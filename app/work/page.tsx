import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/lib/caseStudies";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected front-end work: live products and clearly marked portfolio demos.",
};

export default function WorkPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16 sm:px-10">
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary">Selected work</p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Live products and full-stack builds</h1>
      <p className="mt-4 max-w-2xl text-slate-400">
        Four projects with full case studies: three Arabic-first builds and a live booking product. Each entry states what is live, what is seeded, and where a payment step is simulated.
      </p>

      <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
        {caseStudies.map((c) => (
          <Link key={c.slug} href={`/work/${c.slug}`} className="group grid gap-5 py-7 sm:grid-cols-[160px_1fr_auto] sm:items-center">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <img src={c.image} alt="" className="h-24 w-full object-cover" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {c.mark ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.mark} alt="" width={22} height={22} className="h-[22px] w-[22px]" />
                ) : null}
                <h2 className="text-lg font-semibold">{c.title}</h2>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${c.status === "live" ? "bg-emerald-500/15 text-emerald-400" : "bg-primary/15 text-primary"}`}>
                  {c.status === "live" ? "Live" : "Demo"}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-400">{c.subtitle}</p>
              <p className="mt-2 text-xs text-slate-500">{c.stack.join(" · ")}</p>
            </div>
            <span className="hidden text-sm font-semibold text-slate-400 transition group-hover:text-primary sm:block">Read case study →</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
