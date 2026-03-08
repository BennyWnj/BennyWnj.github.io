import { Download, Github, Mail } from 'lucide-react';

import { profile } from '@/content/portfolio';
import { Reveal } from '@/components/ui/reveal';

export function HeroSection(): JSX.Element {
  return (
    <section id="home" className="scroll-mt-24">
      <Reveal>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">AI / Search / Full-Stack Engineering</p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 md:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-3 max-w-4xl text-lg text-slate-700 dark:text-slate-200 md:text-xl">{profile.title}</p>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300 md:text-base">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition hover:bg-cyan-700"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>

          <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
            Building end-to-end AI products with technical depth, product clarity, and founder execution.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
