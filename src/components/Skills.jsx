import { skills, softSkills } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-border py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal-light">
          Tech Stack
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
          The tools behind <span className="text-teal">the systems.</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {skills.map((group) => (
            <div
              key={group.group}
              className="rounded-xl border border-border bg-card/40 p-6 transition-colors hover:border-teal/30"
            >
              <h3 className="font-mono text-sm font-semibold text-teal-light">{group.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-border bg-card/40 p-6">
          <h3 className="font-mono text-sm font-semibold text-teal-light">Soft Skills</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {softSkills.map((item) => (
              <span
                key={item}
                className="rounded-full border border-teal/20 bg-teal/5 px-3 py-1 text-xs text-teal-light"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
