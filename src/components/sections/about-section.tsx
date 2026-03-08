import { aboutSummary } from '@/content/portfolio';
import { Section } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';

export function AboutSection(): JSX.Element {
  return (
    <Section
      id="about"
      title="About"
      subtitle="A concise view of the technical systems and product surfaces I focus on."
    >
      <Reveal>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 md:p-8">
          <p className="max-w-4xl text-sm leading-7 text-slate-700 dark:text-slate-200 md:text-base">{aboutSummary}</p>
        </div>
      </Reveal>
    </Section>
  );
}
