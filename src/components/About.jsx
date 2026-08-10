import { profile, highlights, stats } from '../data';
import Icon from './Icons';

export default function About() {
  return (
    <section id="about" className="relative border-t border-border py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal-light">
          About Me
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
          Building <span className="text-teal">reliable backends</span>,{' '}
          <span className="italic text-slate-400">one clean layer at a time.</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[0.7fr_1fr_1fr]">
          <div className="mx-auto w-full max-w-[220px] lg:mx-0">
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl bg-teal/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-border">
                <img
                  src={profile.photo}
                  alt={profile.fullName}
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-base/90 to-transparent p-3">
                  <p className="flex items-center gap-1.5 font-mono text-[11px] text-teal-light">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal animate-blink" />
                    {profile.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="space-y-4 text-[15px] leading-relaxed text-muted">
              {profile.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <blockquote className="mt-8 rounded-xl border border-teal/20 bg-teal/5 p-6 font-display text-[15px] italic leading-relaxed text-slate-200">
              &quot;{profile.mission}&quot;
            </blockquote>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-border bg-card/40 p-4 text-center">
                  <p className="font-display text-2xl font-bold text-teal-light">{s.value}</p>
                  <p className="mt-1 font-mono text-[11px] text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="group rounded-xl border border-border bg-card/50 p-6 transition-colors hover:border-teal/40 hover:bg-card"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal-light">
                  <Icon name={h.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{h.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
