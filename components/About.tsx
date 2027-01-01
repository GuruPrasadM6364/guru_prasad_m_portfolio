import Section from "./Section";
import { about } from "@/data/site";

export default function About() {
  const { education } = about;
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 md:grid-cols-5">
        <div className="space-y-5 md:col-span-3">
          {about.paragraphs.map((p, i) => (
            <p key={i} className="max-w-prose text-base leading-8 text-muted">
              {p}
            </p>
          ))}
        </div>

        <div className="rounded-2xl border border-line bg-surface/60 p-6 md:col-span-2">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">Education</p>
          <div className="mt-5 border-l border-accent/50 pl-5">
            <p className="font-serif text-lg font-semibold text-text">{education.institution}</p>
            <p className="mt-1 text-sm text-muted">{education.degree}</p>
            <p className="mt-3 text-sm text-muted">Graduating {education.graduation}</p>
            <p className="mt-1 text-sm font-medium text-text">
              CGPA {education.cgpa} <span className="font-normal text-muted">({education.cgpaNote})</span>
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
