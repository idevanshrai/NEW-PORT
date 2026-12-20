import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { AWARDS, PROFILE } from '../data';
import { EASE } from '../lib/motion';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

/** Short on purpose: who I am, what I like building, four facts. */
export const About = () => {
  const [awards, setAwards] = useState(false);

  return (
    <section id="about" className="relative scroll-mt-20 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-page">
        <SectionHead n="01" label="About" word="A bit" italic="about me" />

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12">
          <div className="md:col-span-3">
            <figure>
              <img
                src="/about-me.jpg"
                alt="Devansh at a laptop in his school robotics lab"
                width={841}
                height={864}
                loading="lazy"
                decoding="async"
                // phones have no hover, so the photo stays in colour there
                className="w-full max-w-[200px] contrast-[1.1] transition duration-700 md:max-w-[240px] md:grayscale md:hover:grayscale-0"
              />
              <figcaption className="label mt-3">School robotics lab</figcaption>
            </figure>
          </div>

          <div className="md:col-span-9">
            <Reveal>
              <p className="max-w-3xl font-serif text-3xl leading-[1.1] text-paper md:text-[2.75rem]">
                I like the engineering around a model as much as the model: <em>clean data in, checkable results out</em>, and an interface people
                actually use.
              </p>
            </Reveal>

            <div className="mt-10 grid max-w-3xl gap-6 lg:grid-cols-2 lg:gap-8">
              {PROFILE.about.map((p, i) => (
                <Reveal key={i} delay={0.06 * i}>
                  <p className="leading-relaxed text-mute">{p}</p>
                </Reveal>
              ))}
            </div>

            <dl className="mt-12 grid max-w-3xl grid-cols-2 border-t border-line md:grid-cols-4">
              {PROFILE.facts.map((f) => (
                <div key={f.k} className="border-b border-line py-4 pr-4">
                  <dt className="label">{f.k}</dt>
                  <dd className="mt-2 text-sm text-paper">{f.v}</dd>
                </div>
              ))}
            </dl>

            {/* recognition, one click away */}
            <div className="mt-10 max-w-3xl">
              <button
                onClick={() => setAwards((v) => !v)}
                aria-expanded={awards}
                aria-controls="awards"
                className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-paper"
              >
                <span className="link-underline">{awards ? 'Hide recognition' : `Robotics & academic recognition (${AWARDS.length})`}</span>
                <span className={`text-lime transition-transform duration-300 ${awards ? 'rotate-45' : ''}`}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {awards && (
                  <motion.ul
                    id="awards"
                    key="awards"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="mt-4 grid overflow-hidden md:grid-cols-2 md:gap-x-10"
                  >
                    {AWARDS.map((a) => (
                      <li key={a.what + a.where} className="border-t border-line py-4">
                        <div className="flex justify-between gap-4 text-paper">
                          <span>{a.what}</span>
                          <span className="font-mono text-xs text-mute">{a.year}</span>
                        </div>
                        <p className="mt-1 text-sm text-mute">{a.where}</p>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
