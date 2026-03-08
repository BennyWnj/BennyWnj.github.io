'use client';

import { ExternalLink } from 'lucide-react';
import { useMemo, useState } from 'react';

import { projectCategories, projects, type ProjectCategory } from '@/content/portfolio';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';
import { cn } from '@/lib/utils';

export function ProjectsSection(): JSX.Element {
  const [active, setActive] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (active === 'All') return projects;
    return projects.filter((project) => project.category === active);
  }, [active]);

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="Selected systems with strong product framing and technical depth."
    >
      <div className="mb-6 flex flex-wrap gap-2">
        {projectCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              'min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition',
              active === category
                ? 'border-accent bg-accent text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <Reveal key={project.title} className={index % 2 === 1 ? 'md:translate-y-4' : undefined}>
            <article className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50 md:text-xl">{project.title}</h3>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-300 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    aria-label={`Open ${project.title}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
              </div>

              <p className="text-sm leading-7 text-slate-700 dark:text-slate-200 md:text-base">{project.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tag}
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
