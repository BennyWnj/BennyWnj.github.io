import { profile } from '@/content/portfolio';
import { Reveal } from '@/components/ui/reveal';
import { Section } from '@/components/ui/section';

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', value: profile.github, href: profile.github },
  { label: 'Website', value: profile.website, href: profile.website },
  { label: 'LinkedIn', value: profile.linkedin, href: profile.linkedin }
];

export function ContactSection(): JSX.Element {
  return (
    <Section
      id="contact"
      title="Contact"
      subtitle="Open to conversations on AI product engineering, technical leadership, and founder-minded roles."
      className="pb-12"
    >
      <Reveal>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 md:p-8">
          <div className="grid gap-3 md:grid-cols-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="flex min-h-11 items-center justify-between rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>{link.label}</span>
                <span className="truncate text-slate-500 dark:text-slate-400">{link.value}</span>
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
