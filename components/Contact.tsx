import Section from "./Section";
import { site } from "@/data/site";

export default function Contact() {
  const items = [
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "LinkedIn", value: site.linkedin, href: site.linkedin },
    { label: "GitHub", value: site.github, href: site.github },
  ].filter((i) => i.value);

  return (
    <Section id="contact" title="Contact">
      <div className="rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
        <p className="max-w-prose text-base leading-8 text-muted">
          I am open to AI Engineer roles and related opportunities. You are welcome to reach out.
        </p>
      {items.length === 0 ? (
        <p className="mt-6 text-muted">Contact details will be added soon.</p>
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {items.map((i) => (
            <li key={i.label} className="rounded-xl border border-line/80 bg-ink/50 p-4">
              <span className="block text-xs font-medium uppercase tracking-wider text-muted">{i.label}</span>
              <a
                href={i.href}
                target={i.label === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                className="mt-2 inline-block break-all text-sm font-medium text-text transition-colors hover:text-accent"
              >
                {i.value.replace(/^https?:\/\//, "")}
              </a>
            </li>
          ))}
        </ul>
      )}
      </div>
    </Section>
  );
}
