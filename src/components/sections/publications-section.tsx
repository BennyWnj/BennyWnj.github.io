import { publications } from '@/content/portfolio';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';

export function PublicationsSection(): JSX.Element {
  return (
    <Section id="publications" title="Publications" subtitle="Research work focused on faithful summarization and activity recognition.">
      <div className="grid gap-4">
        {publications.map((publication) => (
          <Reveal key={publication.title}>
            <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 md:p-6">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50 md:text-lg">{publication.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {publication.venue} {publication.year}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
