import { experience } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="relative border-t border-border py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal-light">
          Career Journey
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
          Growth that <span className="italic text-slate-400">speaks in</span>{' '}
          <span className="text-teal">shipped systems.</span>
        </h2>

        <div className="relative mt-16">
          <div className="absolute left-3 top-2 h-full w-px bg-gradient-to-b from-teal via-teal/40 to-transparent md:left-1/2" />

          <div className="space-y-10">
            {experience.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.period}
                  className={`relative flex flex-col md:flex-row md:items-center ${
                    isLeft ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  <span className="absolute left-3 top-2 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-teal shadow-glow md:left-1/2" />

                  <div className="w-full pl-10 md:w-1/2 md:pl-0" />

                  <div className={`w-full pl-10 md:w-1/2 ${isLeft ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}>
                    <div className="rounded-xl border border-border bg-card/50 p-6 transition-colors hover:border-teal/30">
                      <p className="font-mono text-xs text-teal-light">{item.period}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">{item.role}</h3>
                      <p className="text-sm text-muted">{item.org}</p>
                      <p className="mt-3 text-[13px] leading-relaxed text-slate-400">{item.description}</p>
                      <div className={`mt-4 flex flex-wrap gap-2 ${isLeft ? '' : 'md:justify-end'}`}>
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
