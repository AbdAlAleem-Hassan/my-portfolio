import GridBackdrop from './GridBackdrop';
import { profile } from '../data';
import Icon from './Icons';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <GridBackdrop />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 font-mono text-xs text-teal-light">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            available for new opportunities
          </div>

          <p className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-teal-light">
            $ whoami
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m {profile.name.split(' ')[0]}
            <span className="text-teal">.</span>
            <br />
            <span className="text-slate-400">I build </span>
            <span className="italic text-teal-light">.NET systems</span>
            <span className="text-slate-400"> that scale.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline} Full Stack .NET Developer specializing in Clean, Onion and
            3-Tier architectures — from REST APIs to the Blazor front ends that consume them.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="rounded-full bg-teal px-6 py-3 font-display text-sm font-semibold text-base transition-transform hover:-translate-y-0.5 hover:shadow-glow"
            >
              View My Work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 rounded-full border border-border px-6 py-3 font-display text-sm font-semibold text-slate-200 transition-colors hover:border-teal/50 hover:text-teal-light"
            >
              <Icon name="mail" className="h-4 w-4" />
              Say Hello
            </a>
          </div>

          <div className="mt-12 flex items-center gap-3 font-mono text-xs text-muted">
            <div className="h-px w-10 bg-border" />
            SCROLL
            <Icon name="arrowUpRight" className="h-3 w-3 rotate-90" />
          </div>
        </div>

        {/* Terminal-style card as the signature visual */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 rounded-2xl bg-teal/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-center gap-1.5 border-b border-border bg-surface px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono text-xs text-muted">profile.cs</span>
            </div>
            <div className="p-5 font-mono text-[13px] leading-relaxed">
              <p><span className="text-violet">public class</span> <span className="text-teal-light">Developer</span></p>
              <p>{'{'}</p>
              <p className="pl-4"><span className="text-violet">string</span> Name = <span className="text-amber-300">&quot;{profile.fullName}&quot;</span>;</p>
              <p className="pl-4"><span className="text-violet">string</span> Role = <span className="text-amber-300">&quot;{profile.title}&quot;</span>;</p>
              <p className="pl-4"><span className="text-violet">string[]</span> Stack =</p>
              <p className="pl-8">[<span className="text-amber-300">&quot;C#&quot;</span>, <span className="text-amber-300">&quot;ASP.NET Core&quot;</span>, <span className="text-amber-300">&quot;EF Core&quot;</span>, <span className="text-amber-300">&quot;SQL&quot;</span>];</p>
              <p className="pl-4"><span className="text-violet">bool</span> LovesCleanCode = <span className="text-sky-400">true</span>;</p>
              <p>{'}'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
