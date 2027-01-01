"use client";

import { useState } from "react";
import Section from "./Section";
import { coreSkills, certificates } from "@/data/site";

const INITIAL_CERTIFICATE_COUNT = 3;

export default function Skills() {
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const visibleCertificates = showAllCertificates
    ? certificates
    : certificates.slice(0, INITIAL_CERTIFICATE_COUNT);

  return (
    <Section id="skills" title="Skills">
      <div className="grid items-start gap-4 sm:grid-cols-2">
        {coreSkills.map((g) => (
          <div key={g.group} className="rounded-2xl border border-line bg-surface/50 p-5">
            <h3 className="flex items-center gap-2 text-sm font-medium text-text">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {g.group}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-line bg-ink/60 px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent/60 hover:text-text"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 flex items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">Learning</p>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-text">Certificates</h3>
        </div>
        <span className="pb-1 text-sm text-muted">{certificates.length} credentials</span>
      </div>
      {certificates.length === 0 ? (
        <p className="mt-5 rounded-2xl border border-dashed border-line p-8 text-muted">
          Certificates are being added.
        </p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCertificates.map((c) => (
            <figure
              key={c.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-black/15"
            >
              {c.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.image}
                  alt={`${c.title} certificate`}
                  className="aspect-[4/3] w-full border-b border-line object-cover"
                />
              )}
              <figcaption className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold leading-relaxed text-text">{c.title}</p>
                    <p className="mt-2 text-sm text-muted">{c.issuer}</p>
                  </div>
                  <span className="shrink-0 rounded-lg border border-accent/30 bg-accent/10 px-2 py-1 text-[10px] font-semibold tracking-wider text-accent">
                    CERT
                  </span>
                </div>
                {c.issued && <p className="mt-1 text-xs text-muted">Issued {c.issued}</p>}
                {c.link && (
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex w-fit items-center gap-1 pt-5 text-sm font-medium text-accent hover:underline"
                  >
                    View certificate
                  </a>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      {certificates.length > INITIAL_CERTIFICATE_COUNT && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllCertificates((current) => !current)}
            className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
            aria-expanded={showAllCertificates}
          >
            {showAllCertificates ? "Show fewer certificates" : "Show more certificates"}
          </button>
        </div>
      )}
    </Section>
  );
}
