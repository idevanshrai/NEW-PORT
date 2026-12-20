import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { caseStudy } from '../content/caseStudies';
import { WORK } from '../data';
import { ProjectVisual } from '../components/Work';
import { Back, PageShell } from './PageShell';
import { NotFound } from './NotFound';

const show = (s: string) => import.meta.env.DEV || !s.startsWith('TODO');

/** One section of the write-up: label in the left quarter, content in the rest. */
const Part = ({ n, title, children }: { n: string; title: string; children: ReactNode }) => (
  <section className="mt-20 grid gap-6 border-t border-line pt-10 md:mt-24 md:grid-cols-12 md:gap-10">
    <h2 className="label md:col-span-3">
      <span className="text-lime">{n}</span> — {title}
    </h2>
    <div className="md:col-span-9">{children}</div>
  </section>
);

export const CaseStudyPage = ({ slug }: { slug: string }) => {
  const cs = caseStudy(slug);
  const idx = WORK.findIndex((w) => w.slug === slug);
  const p = WORK[idx];
  if (!cs || !p) return <NotFound />;
  const next = WORK[(idx + 1) % WORK.length];

  return (
    <PageShell title={p.name}>
      <article className="mx-auto max-w-page">
        <Back href="/#work">All work</Back>

        <header className="mt-10 pb-4">
          <p className="label">
            Case study · {p.kind} · {cs.timeline}
          </p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            className="display mt-5 text-[15vw] text-paper md:text-[8.5vw] xl:text-[8rem]"
          >
            {p.name}
          </motion.h1>
          <p className="mt-6 max-w-3xl font-serif text-3xl leading-tight text-paper md:text-4xl">{cs.tagline}</p>

          <dl className="mt-12 grid gap-y-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pr-6">
              <dt className="label">My part</dt>
              <dd className="mt-2 text-paper">{p.role}</dd>
            </div>
            <div className="pr-6">
              <dt className="label">Stack</dt>
              <dd className="mt-2 text-paper">{p.stack.join(', ')}</dd>
            </div>
            <div className="pr-6">
              <dt className="label">Status</dt>
              <dd className="mt-2 text-paper">{p.status}</dd>
            </div>
            <div>
              <dt className="label">Links</dt>
              <dd className="mt-2 flex gap-4">
                {p.repo ? (
                  <a href={p.repo} target="_blank" rel="noopener" className="link-underline text-paper">
                    Code on GitHub ↗
                  </a>
                ) : (
                  <span className="text-mute">Code not public</span>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener" className="link-underline text-paper">
                    Live ↗
                  </a>
                )}
              </dd>
            </div>
          </dl>
        </header>

        <div className="mt-12">
          <ProjectVisual p={p} eager />
        </div>

        {cs.note && <p className="mt-10 max-w-3xl border-l-2 border-lime pl-5 text-mute md:ml-[25%]">{cs.note}</p>}

        <Part n="01" title="Problem">
          <div className="prose-dr">
            {cs.problem.filter(show).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Part>

        <Part n="02" title="Engineering approach">
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
            {cs.approach.map((a) => (
              <li key={a.title} className="bg-ink p-6">
                <h3 className="text-lg text-paper">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-paper/75">{a.body}</p>
              </li>
            ))}
          </ul>
        </Part>

        <Part n="03" title="Implementation">
          <div className="space-y-10">
            {cs.implementation.map((h) => (
              <div key={h.title} className="prose-dr">
                <h3>{h.title}</h3>
                <p>{h.body}</p>
                {h.code && (
                  <pre>
                    <code>{h.code}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        </Part>

        {cs.shots.length > 0 && (
          <Part n="04" title="Screens">
            <div className="grid gap-10">
              {cs.shots.map((s) => (
                <figure key={s.src}>
                  <img src={s.src} alt={s.caption} width={s.width} height={s.height} loading="lazy" decoding="async" className="h-auto w-full border border-line" />
                  <figcaption className="label mt-3">{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Part>
        )}

        <Part n={cs.shots.length ? '05' : '04'} title="Outcome">
          <ul className="prose-dr">
            {cs.outcome.filter(show).map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </Part>

        <Part n={cs.shots.length ? '06' : '05'} title="Limits & what’s next">
          <ul className="max-w-2xl space-y-3 text-paper/75">
            {cs.limits.filter(show).map((l) => (
              <li key={l} className="flex gap-3 leading-relaxed">
                <span aria-hidden className="mt-[0.75em] h-px w-3 shrink-0 bg-mute" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </Part>

        {next && next.slug !== slug && (
          <a href={`/work/${next.slug}`} className="group mt-32 block border-t border-line pt-10">
            <p className="label">Next case study</p>
            <p className="display mt-4 text-5xl text-paper transition-colors group-hover:text-lime md:text-8xl">{next.name} →</p>
          </a>
        )}
      </article>
    </PageShell>
  );
};
