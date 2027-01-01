"use client";

import { useState } from "react";
import Section from "./Section";
import { projects } from "@/data/site";

const INITIAL_PROJECT_COUNT = 2;

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState<Set<string>>(new Set());
  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_PROJECT_COUNT);

  const toggleDetails = (title: string) => {
    setExpandedProjects((current) => {
      const next = new Set(current);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  };

  return (
    <Section id="projects" title="Projects">
      {projects.length === 0 ? (
        <p className="rounded-md border border-dashed border-line p-8 text-muted">
          Projects are being added. Check back soon, or see my GitHub profile for current work.
        </p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {visibleProjects.map((p, index) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface/80 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/20"
            >
              {p.image ? (
                <div className="relative overflow-hidden border-b border-line bg-ink">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={`Screenshot of ${p.title}`}
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-text backdrop-blur">
                    Project {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              ) : (
                <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_50%_0%,rgba(123,163,209,0.18),transparent_65%),#0E1318]">
                  <span className="absolute left-4 top-4 rounded-full border border-line bg-ink/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-text">
                    Project {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-serif text-xl font-semibold leading-snug text-text">{p.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tech.slice(0, 4).map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line/90 bg-ink/60 px-2.5 py-1 text-xs text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5 text-sm">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-text transition-colors hover:border-accent hover:text-accent"
                    >
                      GitHub
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-line px-3 py-1.5 text-xs font-medium text-text transition-colors hover:border-accent hover:text-accent"
                    >
                      Live Demo
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleDetails(p.title)}
                    className="rounded-full px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent/10"
                    aria-expanded={expandedProjects.has(p.title)}
                    aria-controls={`project-details-${index}`}
                  >
                    {expandedProjects.has(p.title) ? "Less Details" : "More Details"}
                  </button>
                </div>
                {expandedProjects.has(p.title) && (
                  <div id={`project-details-${index}`} className="mt-5">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-muted">
                      {p.description}
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
      {projects.length > INITIAL_PROJECT_COUNT && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((current) => !current)}
            className="rounded-md border border-line px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
            aria-expanded={showAll}
          >
            {showAll ? "Show fewer projects" : "Show more projects"}
          </button>
        </div>
      )}
    </Section>
  );
}
