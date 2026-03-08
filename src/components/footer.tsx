export function Footer(): JSX.Element {
  return (
    <footer className="border-t border-slate-200 py-6 dark:border-slate-800">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 text-sm text-slate-500 dark:text-slate-400 md:px-8">
        <p>© {new Date().getFullYear()} Bingyao Wang</p>
        <p>Built with Next.js, TypeScript, and Tailwind CSS</p>
      </div>
    </footer>
  );
}
