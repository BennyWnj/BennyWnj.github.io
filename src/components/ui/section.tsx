import { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, subtitle, children, className }: SectionProps): JSX.Element {
  return (
    <section id={id} className={cn('scroll-mt-24', className)}>
      <div className="mb-6 space-y-2">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50 md:text-3xl">
          {title}
        </h2>
        {subtitle ? <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-300 md:text-base">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}
