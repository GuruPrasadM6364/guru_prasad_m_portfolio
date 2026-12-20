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
              className="flex flex-col overflow-hidden rounded-md border border-line bg-surface"
            >
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image}
                  alt={`Screenshot of ${p.title}`}
                  className="aspect-video w-full border-b border-line object-cover"
                />
              ) : (
                <div className="aspect-video w-full border-b border-line bg-ink" aria-hidden />
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-semibold text-text">{p.title}</h3>
                <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      GitHub
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="text-accent hover:underline"
                    >
                      Live Demo
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleDetails(p.title)}
                    className="text-accent hover:underline"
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
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded border border-line px-2 py-0.5 text-xs text-muted"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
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
