import Section from "./Section";
import { achievements } from "@/data/site";

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <ol className="ml-2 space-y-5 border-l border-line pl-6">
        {achievements.map((a) => (
          <li
            key={a.title}
            className="relative rounded-2xl border border-line bg-surface/50 p-5 before:absolute before:-left-[1.95rem] before:top-6 before:h-2.5 before:w-2.5 before:rounded-full before:border-2 before:border-ink before:bg-accent before:content-['']"
          >
            <p className="font-medium text-text">{a.title}</p>
            {a.year && <p className="mt-2 text-xs font-medium uppercase tracking-wider text-accent">{a.year}</p>}
            {a.detail && (
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{a.detail}</p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
