import Image from "next/image";
import { site, about } from "@/data/site";

const btnPrimary =
  "rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-[#95b6dd]";
const btnSecondary =
  "rounded-md border border-line px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent";

export default function Hero() {
  const { education } = about;
  return (
    <section id="top">
      <div className="mx-auto max-w-5xl px-6 pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-14">
          <div>
            <h1 className="font-serif text-5xl font-bold leading-[1.1] tracking-tight text-text md:text-7xl">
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

          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border border-line bg-surface shadow-xl md:max-w-none">
            <Image
              src="/profile.png"
              alt={`${site.name} portrait`}
              fill
              priority
              sizes="(min-width: 768px) 288px, (min-width: 640px) 320px, 256px"
              className="object-cover"
            />
          </div>
        </div>

        <dl className="mt-14 grid max-w-2xl grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-muted">College</dt>
            <dd className="mt-1 text-sm font-medium text-text">{education.institution}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Branch and batch</dt>
            <dd className="mt-1 text-sm font-medium text-text">AIML, {education.graduation}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">CGPA</dt>
            <dd className="mt-1 text-sm font-medium text-text">
              {education.cgpa}
              <span className="font-normal text-muted"> ({education.cgpaNote})</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
