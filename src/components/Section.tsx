import type { ReactNode } from "react";

export function Section({ eyebrow, title, intro, children, className = "" }: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal max-w-2xl">
          {eyebrow && <p className="text-sm font-bold uppercase tracking-[0.2em] text-safety-600">{eyebrow}</p>}
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">{title}</h2>
          {intro && <p className="mt-4 text-lg leading-8 text-slate-600">{intro}</p>}
        </div>
        <div className="reveal mt-10">{children}</div>
      </div>
    </section>
  );
}

export function PageHeader({ title, intro, crumbs }: { title: string; intro?: string; crumbs?: ReactNode }) {
  return (
    <div className="bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {crumbs && <div className="mb-3 text-sm text-navy-200">{crumbs}</div>}
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        {intro && <p className="mt-3 max-w-3xl text-lg text-navy-100">{intro}</p>}
      </div>
      <div className="hazard h-1.5" aria-hidden />
    </div>
  );
}
