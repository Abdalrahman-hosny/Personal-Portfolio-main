import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bySlug, caseStudies } from "@/lib/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = bySlug(slug);
  return { title: c ? `${c.title} — case study` : "Case study", description: c?.subtitle };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = bySlug(slug);
  if (!c) notFound();

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-14 sm:px-10">
      <Link href="/work" className="text-sm font-semibold text-slate-400 transition hover:text-primary">← All work</Link>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${c.status === "live" ? "bg-emerald-500/15 text-emerald-400" : "bg-primary/15 text-primary"}`}>
          {c.status === "live" ? "Live" : "Portfolio demo"}
        </span>
        <span className="text-xs text-slate-500">{c.year}</span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        {c.mark ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.mark} alt="" width={40} height={40} className="h-10 w-10 shrink-0" />
        ) : null}
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{c.title}</h1>
      </div>
      <p className="mt-3 max-w-2xl text-lg text-slate-400">{c.subtitle}</p>

      <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <img src={c.image} alt="" className="h-64 w-full object-cover sm:h-80" />
      </div>

      <dl className="mt-8 grid gap-6 border-y border-white/10 py-6 sm:grid-cols-3">
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Scope</dt>
          <dd className="mt-1 text-sm">{c.role}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Stack</dt>
          <dd className="mt-1 text-sm">{c.stack.join(", ")}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">Status</dt>
          <dd className="mt-1 text-sm">{c.statusNote}</dd>
        </div>
      </dl>

      <section className="mt-10">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">The problem it addresses</h2>
        <p className="mt-3 leading-relaxed text-slate-300">{c.problem}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Project scope</h2>
        <ul className="mt-4 space-y-3">
          {c.built.map((b) => (
            <li key={b} className="flex gap-3 text-slate-300">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Engineering notes</h2>
        <ul className="mt-4 space-y-3">
          {c.notes.map((n) => (
            <li key={n} className="flex gap-3 text-slate-400">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/25" />
              <span className="leading-relaxed">{n}</span>
            </li>
          ))}
        </ul>
      </section>

      {(c.liveUrl || c.repoUrl) && (
        <section className="mt-10 flex flex-wrap gap-3">
          {c.liveUrl && (
            <a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-bold text-black transition hover:brightness-95">
              Open the live site
            </a>
          )}
          {c.repoUrl && (
            <a href={c.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-2xl border border-white/15 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-primary/40 hover:text-primary">
              Read the code
            </a>
          )}
        </section>
      )}

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm">
        <Link href="/work" className="font-semibold text-slate-400 transition hover:text-primary">← All work</Link>
        <Link href="/contact" className="font-semibold text-slate-400 transition hover:text-primary">Get in touch →</Link>
      </div>
    </main>
  );
}
