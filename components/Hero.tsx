import Image from "next/image";
import { site, about } from "@/data/site";

const btnPrimary =
  "rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-[#95b6dd]";
const btnSecondary =
  "rounded-md border border-line px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent";

export default function Hero() {
  const { education } = about;
  return (
    <section id="top" className="hero-glow">
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:pb-24 md:pt-24">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-14">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              AI &amp; Machine Learning
            </p>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-text sm:text-6xl xl:text-7xl">
              {site.name}
            </h1>
            <p className="mt-4 font-serif text-xl text-accent md:text-2xl">
              {site.role}
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {site.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {site.resume && (
                <a href={site.resume} className={btnPrimary} download>
                  Download resume
                </a>
              )}
              {site.github && (
                <a href={site.github} className={btnSecondary} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
              {site.linkedin && (
                <a href={site.linkedin} className={btnSecondary} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}
              {!site.resume && (
                <a href="#contact" className={btnPrimary}>
                  Get in touch
                </a>
              )}
            </div>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-2xl shadow-black/30 ring-1 ring-accent/10 md:max-w-none">
            <Image
              src="/profile.png"
              alt={`${site.name} portrait`}
              fill
              priority
              sizes="(min-width: 768px) 288px, (min-width: 640px) 320px, 256px"
              className="object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl border border-white/10 bg-ink/80 px-4 py-3 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-sm font-medium text-text">AI &amp; Machine Learning</span>
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-3 border-t border-line/80 pt-8 sm:grid-cols-3">
          <div className="rounded-xl border border-line/80 bg-surface/50 p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-muted">College</dt>
            <dd className="mt-2 text-sm font-medium leading-relaxed text-text">{education.institution}</dd>
          </div>
          <div className="rounded-xl border border-line/80 bg-surface/50 p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-muted">Branch and batch</dt>
            <dd className="mt-2 text-sm font-medium text-text">AIML, {education.graduation}</dd>
          </div>
          <div className="rounded-xl border border-line/80 bg-surface/50 p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-muted">CGPA</dt>
            <dd className="mt-2 text-lg font-semibold text-text">
              {education.cgpa}
              <span className="ml-1 text-xs font-normal text-muted">({education.cgpaNote})</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
