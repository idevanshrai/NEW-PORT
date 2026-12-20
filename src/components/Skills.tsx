import { SKILL_GROUPS } from '../data';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

/** Grouped skills, each group tied to where it was actually used. No progress bars, no percentages. */
export const Skills = () => (
  <section id="skills" className="relative scroll-mt-20 px-5 py-24 md:px-10 md:py-32">
    <div className="mx-auto max-w-page">
      <SectionHead n="04" label="Skills" word="Technical" italic="skills" />
      <ul className="mt-14 border-b border-line md:mt-20">
        {SKILL_GROUPS.map((g, i) => (
          <li key={g.group} className="border-t border-line">
            <Reveal delay={0.04 * i} className="grid gap-4 py-7 md:grid-cols-12 md:gap-10">
              <h3 className="text-xl text-paper md:col-span-3">{g.group}</h3>
              <p className="flex flex-wrap gap-x-2 gap-y-2 md:col-span-5">
                {g.items.map((it) => (
                  <span key={it} className="border border-line px-2.5 py-1 text-sm text-paper/85">
                    {it}
                  </span>
                ))}
              </p>
              <p className="text-sm leading-relaxed text-mute md:col-span-4">{g.evidence}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
