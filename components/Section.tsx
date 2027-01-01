export default function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line/80">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-24">
        <div className="flex items-center gap-4">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-text md:text-4xl">
            {title}
          </h2>
        </div>
        <div className="mt-9">{children}</div>
      </div>
    </section>
  );
}
