import { experiences } from '@/content/portfolio';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';

export function ExperienceSection(): JSX.Element {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Product-facing engineering across AI systems, search, and platform architecture."
    >
      <div className="grid gap-4">
        {experiences.map((experience) => (
          <Reveal key={experience.company}>
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 md:p-7">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">{experience.company}</h3>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{experience.role}</p>
                </div>
                <span className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:text-slate-300">
                  {experience.period}
                </span>
              </div>
              <ul className="space-y-2">
                {experience.highlights.map((highlight) => (
                  <li key={highlight} className="text-sm leading-7 text-slate-700 dark:text-slate-200 md:text-base">
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
