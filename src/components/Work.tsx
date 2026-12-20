import { WORK, type Project } from '../data';
import { track } from '../lib/bus';
import { Pipeline } from './Pipeline';
import { Reveal } from './Reveal';
import { SectionHead } from './SectionHead';

const STEPS = [
  ['Problem', 'problem'],
  ['Approach', 'approach'],
  ['Implementation', 'implementation'],
  ['Outcome', 'outcome'],
] as const;

/** A real screenshot (16:10) or, where no screenshot is worth showing, the pipeline diagram at its natural height. */
export const ProjectVisual = ({ p, eager = false }: { p: Project; eager?: boolean }) =>
  p.visual.type === 'image' ? (
    <img
      src={p.visual.src}
      alt={p.visual.alt}
      width={p.visual.width}
      height={p.visual.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="aspect-[16/10] w-full border border-line object-cover object-left-top"
    />
  ) : (
    <Pipeline steps={p.visual.steps} label={`How ${p.name} works`} />
  );

const ProjectRow = ({ p, i }: { p: Project; i: number }) => (
  <article className="border-t border-line py-14 md:py-20" aria-labelledby={`p-${p.slug}`}>
    <Reveal>
      <p className="label flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <span>
          <span className="text-lime">{String(i + 1).padStart(2, '0')}</span> / {String(WORK.length).padStart(2, '0')} · {p.kind} · {p.year}
        </span>
        <span className="normal-case tracking-normal">{p.status}</span>
      </p>
    </Reveal>

    <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
      <Reveal className="lg:col-span-5">
        <h3 id={`p-${p.slug}`} className="display text-5xl text-paper md:text-6xl xl:text-7xl">
          <a href={`/work/${p.slug}`} onClick={() => track('project_open', { name: p.name, to: 'case-study' })} className="transition-colors hover:text-lime">
            {p.name}
          </a>
        </h3>
        {p.subtitle && <p className="mt-3 font-serif text-2xl italic text-mute">{p.subtitle}</p>}
        <p className="mt-6 max-w-md leading-relaxed text-paper/85">{p.blurb}</p>

        <dl className="mt-8 space-y-4 text-sm">
          <div>
            <dt className="label">My part</dt>
            <dd className="mt-1 text-paper">{p.role}</dd>
          </div>
          <div>
            <dt className="label">Stack</dt>
            <dd className="mt-1 text-paper/85">{p.stack.join(' · ')}</dd>
          </div>
        </dl>

        <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[12px] uppercase tracking-[0.12em]">
          <a
            href={`/work/${p.slug}`}
            onClick={() => track('project_open', { name: p.name, to: 'case-study' })}
            className="group inline-flex items-center gap-2 bg-paper px-4 py-2.5 text-ink transition-colors hover:bg-lime hover:text-onlime"
            aria-label={`Read the ${p.name} case study`}
          >
            Case study <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          {p.repo ? (
            <a
              href={p.repo}
              target="_blank"
              rel="noopener"
              onClick={() => track('project_open', { name: p.name, to: 'repo' })}
              className="text-mute link-underline hover:text-paper"
              aria-label={`${p.name} source code on GitHub`}
            >
              Code ↗
            </a>
          ) : (
            <span className="text-mute">Code not public</span>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener" className="text-lime link-underline">
              Live ↗
            </a>
          )}
        </p>
      </Reveal>

      <Reveal delay={0.08} className="lg:col-span-7">
        {p.visual.type === 'image' ? (
          // the screenshot is a second way into the case study (hidden from assistive tech: the title link already covers it)
          <a
            href={`/work/${p.slug}`}
            tabIndex={-1}
            aria-hidden
            className="block overflow-hidden border border-line [&_img]:border-0 [&_img]:transition-transform [&_img]:duration-[900ms] [&_img]:ease-out hover:[&_img]:scale-[1.025]"
          >
            <ProjectVisual p={p} />
          </a>
        ) : (
          <ProjectVisual p={p} />
        )}
      </Reveal>
    </div>

    <dl className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
      {STEPS.map(([title, key], n) => (
        <div key={key} className="bg-ink p-5 md:p-6">
          <dt className="label">
            <span className="text-lime">{n + 1}</span> {title}
          </dt>
          <dd className="mt-3 text-[15px] leading-relaxed text-paper/80">{p.summary[key]}</dd>
        </div>
      ))}
    </dl>
  </article>
);

export const Work = () => (
  <section id="work" className="relative scroll-mt-20 px-5 py-24 md:px-10 md:py-32">
    <div className="mx-auto max-w-page">
      <SectionHead
        n="02"
        label="Work"
        word="Selected"
        italic="work"
        sub="Four projects, each written up from the code. Every one has a longer case study, including what isn’t finished."
      />
      <div className="mt-14 border-b border-line md:mt-20">
        {WORK.map((p, i) => (
          <ProjectRow key={p.slug} p={p} i={i} />
        ))}
      </div>
    </div>
  </section>
);
