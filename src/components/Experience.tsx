import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CERTIFICATES, EDUCATION, EXPERIENCE } from '../data';
import { DocLink } from './ResumeViewer';
import { SectionHead } from './SectionHead';

type Entry = {
  year: string;
  period: string;
  title: string;
  sub: string;
  points: string[];
  tags?: string[];
};

const yearOf = (period: string) => (period.match(/\d{4}/g) ?? ['']).slice(-1)[0];

// Newest first: all roles, then the degree.
const ENTRIES: Entry[] = [
  ...EXPERIENCE.map((r) => ({
    year: yearOf(r.period),
    period: r.period,
    title: r.org,
    sub: r.place ? `${r.role} · ${r.place}` : r.role,
    // TODO lines show (in lime) while you run `npm run dev`, never on the live site
    points: r.points.filter((p) => import.meta.env.DEV || !p.startsWith('TODO')),
    tags: r.tags,
  })),
  ...EDUCATION.slice(0, 1).map((e) => ({
    year: e.period.match(/\d{4}/)?.[0] ?? '',
    period: e.period,
    title: e.school,
    sub: e.what,
    points: [],
  })),
];

/** One stop on the timeline. The dot and the big year light up once the lime line reaches them. */
const Stop = ({ e }: { e: Entry }) => {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  // 0 → 1 as this entry travels from the bottom of the screen to ~45% from the top
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 45%'] });
  const lit = useTransform(scrollYProgress, [0.85, 1], [0, 1]);
  const dotScale = useTransform(lit, [0, 1], [0.6, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 24, 0]);
  // never fully faded: text stays readable even mid-transition
  const opacity = useTransform(scrollYProgress, [0, 0.6], [reduce ? 1 : 0.35, 1]);

  return (
    <li ref={ref} className="relative grid gap-4 pb-20 pl-10 md:grid-cols-12 md:gap-10 md:pb-28 md:pl-0">
      {/* Big year — sticks while you read the entry */}
      <div className="md:col-span-3">
        <span className="display relative block text-5xl md:sticky md:top-28 md:text-[7vw] lg:text-[5.5vw]">
          <span className="text-paper/10">{e.year}</span>
          {/* lime copy fades in on top once the rail reaches this stop */}
          <motion.span aria-hidden style={{ opacity: lit }} className="absolute inset-0 text-lime">
            {e.year}
          </motion.span>
        </span>
      </div>

      {/* The dot sits on the rail */}
      <motion.span
        aria-hidden
        style={{ scale: dotScale }}
        className="absolute left-[3px] top-3 h-3 w-3 rounded-full bg-line ring-4 ring-ink md:left-[calc(25%-6px)] md:top-6"
      >
        <motion.span style={{ opacity: lit }} className="absolute inset-0 rounded-full bg-lime" />
      </motion.span>

      <motion.div style={{ x, opacity }} className="md:col-span-9 md:pl-12">
        <p className="text-sm text-mute">{e.period}</p>
        <h3 className="mt-3 text-3xl font-medium text-paper md:text-[2.75rem] md:leading-tight">{e.title}</h3>
        <p className="mt-2 text-lg text-mute">{e.sub}</p>
        {e.points.length > 0 && (
          <ul className="mt-6 max-w-2xl space-y-3 leading-relaxed text-paper/85">
            {e.points.map((p) => (
              <li key={p} className={p.startsWith('TODO') ? 'text-lime' : 'flex gap-3'}>
                {!p.startsWith('TODO') && <span className="mt-[0.7em] h-px w-3 shrink-0 bg-mute" />}
                <span>{p}</span>
              </li>
            ))}
          </ul>
        )}
        {e.tags && e.tags.length > 0 && (
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">{e.tags.join(' · ')}</p>
        )}
      </motion.div>
    </li>
  );
};

export const Experience = () => {
  const list = useRef<HTMLOListElement>(null);
  // Rail fills from the first stop to the last as you scroll through the section
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 45%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="relative scroll-mt-20 overflow-x-clip px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-page">
        <SectionHead n="03" label="Experience" word="Where I’ve" italic="worked" />

        <ol ref={list} className="relative mt-20 md:mt-28">
          {/* Rail: grey track + lime fill driven by scroll */}
          <span aria-hidden className="absolute bottom-20 left-[8px] top-4 w-px bg-line md:left-[25%]" />
          <motion.span
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute bottom-20 left-[8px] top-4 w-px origin-top bg-lime md:left-[25%]"
          />
          {ENTRIES.map((e) => (
            <Stop key={e.title} e={e} />
          ))}
        </ol>

        {/* certificates: a real preview of each document, opening in the in-page viewer */}
        <div id="certificates" className="scroll-mt-28 border-t border-line pt-10 md:ml-[25%] md:pl-12">
          <div className="flex items-baseline justify-between gap-6">
            <h3 className="label">Certificates</h3>
            <span className="label">{String(CERTIFICATES.length).padStart(2, '0')}</span>
          </div>
          <ul className="mt-6 space-y-6">
            {CERTIFICATES.map((c) => (
              <li key={c.file}>
                <DocLink
                  doc={{ url: c.file, title: `${c.title} — ${c.issuer}`, filename: c.file.split('/').pop()! }}
                  className="group grid overflow-hidden border border-line bg-char transition-colors duration-300 hover:border-paper/40 sm:grid-cols-[minmax(0,260px)_1fr]"
                >
                  {c.thumb && (
                    <span className="grid place-items-center overflow-hidden border-b border-line bg-white sm:border-b-0 sm:border-r">
                      <img
                        src={c.thumb}
                        alt={`${c.title} certificate from ${c.issuer}`}
                        width={1053}
                        height={745}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </span>
                  )}
                  <span className="flex flex-col justify-between gap-6 p-6 md:p-8">
                    <span>
                      <span className="label block">
                        {c.issuer} · {c.date}
                      </span>
                      <span className="mt-3 block text-2xl text-paper">{c.title}</span>
                      {c.note && <span className="mt-3 block max-w-xl text-sm leading-relaxed text-mute">{c.note}</span>}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-paper">
                      <span className="link-underline">View certificate</span>
                      <span className="text-lime transition-transform duration-300 group-hover:translate-x-1">↗</span>
                    </span>
                  </span>
                </DocLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
