import { skillGroups } from '@/content/portfolio';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';

export function SkillsSection(): JSX.Element {
  return (
    <Section id="skills" title="Skills" subtitle="Core stacks and capabilities used to build production-grade AI products.">
      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <Reveal key={group.title}>
            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 md:p-6">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">{group.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 md:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
