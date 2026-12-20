/**
 * A plain, honest diagram of how a project's data flows: one box per stage.
 * Used where there is no real screenshot worth showing. Horizontal on wide
 * screens, vertical on phones.
 */
export const Pipeline = ({ steps, label }: { steps: { label: string; detail: string }[]; label: string }) => (
  <figure className="border border-line bg-char p-5 md:p-8">
    <figcaption className="label mb-8">{label}</figcaption>
    <ol className="relative grid gap-3 lg:grid-cols-5 lg:gap-0">
      {/* the connecting rail */}
      <span aria-hidden className="absolute bottom-4 left-[15px] top-4 w-px bg-line lg:hidden" />
      <span aria-hidden className="absolute left-4 right-4 top-[15px] hidden h-px bg-line lg:block" />
      {steps.map((s, i) => (
        <li key={s.label} className="relative flex items-start gap-4 lg:flex-col lg:gap-5 lg:pr-4">
          <span className="relative z-10 grid h-[31px] w-[31px] shrink-0 place-items-center border border-line bg-ink font-mono text-[11px] text-lime">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span>
            <span className="block text-paper">{s.label}</span>
            <span className="mt-1 block font-mono text-[11px] leading-relaxed text-mute">{s.detail}</span>
          </span>
        </li>
      ))}
    </ol>
  </figure>
);
