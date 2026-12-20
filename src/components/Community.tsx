import { COMMUNITY } from '../data';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

/**
 * Design, communication and community work, as an editorial list: one row per
 * organisation. Compact on purpose, so it supports the engineering rather than competing with it.
 */
export const Community = () => (
  <section id="community" className="relative scroll-mt-20 px-5 py-24 md:px-10 md:py-32">
    <div className="mx-auto max-w-page">
      <SectionHead
        n="05"
        label="Beyond code"
        word="Creative &"
        italic="community"
        sub="Design, social media and event work. It’s good practice for explaining technical things to people who didn’t build them."
      />

      <ol className="mt-14 border-b border-line md:mt-20">
        {COMMUNITY.map((c, i) => (
          <li key={c.org} className="border-t border-line">
            <Reveal delay={0.05 * i}>
              <div className="group relative grid gap-5 py-8 transition-colors duration-500 md:grid-cols-12 md:gap-8 md:py-10">
                {/* a lime hairline grows along the top edge on hover */}
                <span
                  aria-hidden
                  className="absolute left-0 top-[-1px] h-px w-0 bg-lime transition-[width] duration-700 ease-out group-hover:w-full"
                />
                <p className="font-mono text-[11px] text-lime md:col-span-1 md:pt-3">{String(i + 1).padStart(2, '0')}</p>

                <div className="md:col-span-4">
                  <p className="label">{c.kind}</p>
                  <h3 className="display mt-3 text-4xl text-paper md:text-5xl">{c.org}</h3>
                  <p className="mt-2 font-serif text-xl italic text-paper/70">{c.role}</p>
                </div>

                <p className="max-w-md leading-relaxed text-mute md:col-span-4 md:pt-8">{c.note}</p>

                <div className="flex flex-wrap items-start gap-2 md:col-span-3 md:flex-col md:items-end md:pt-8">
                  {c.period && <p className="label mb-1 w-full md:w-auto md:text-right">{c.period}</p>}
                  <ul className="flex flex-wrap gap-2 md:justify-end">
                    {c.tags.map((t) => (
                      <li key={t} className="border border-line px-2.5 py-1 text-xs text-paper/80 transition-colors duration-300 group-hover:border-paper/30">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
