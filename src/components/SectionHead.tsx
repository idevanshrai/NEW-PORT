import { Reveal } from './Reveal';

/** One header style for every section: a small numbered label, then the display title. */
export const SectionHead = ({ n, label, word, italic, sub }: { n: string; label: string; word: string; italic: string; sub?: string }) => (
  <Reveal>
    <p className="label mb-6 flex items-center gap-3">
      <span className="text-lime">{n}</span>
      <span className="h-px w-8 bg-line" />
      {label}
    </p>
    <h2 className="display text-6xl text-paper md:text-[7vw] xl:text-[7.5rem]">
      {word}
      <span className="font-serif font-normal italic tracking-normal"> {italic}</span>
    </h2>
    {sub && <p className="mt-6 max-w-lg text-mute">{sub}</p>}
  </Reveal>
);
