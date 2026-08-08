import { projects, profile } from '../data';
import ProjectCard from './ProjectCard';
import Icon from './Icons';

export default function Projects() {
  return (
    <section id="projects" className="relative border-t border-border py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal-light">
              Selected Work
            </p>
            <h2 className="max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
              Projects that <span className="text-teal">ship</span>{' '}
              <span className="italic text-slate-400">and hold up.</span>
            </h2>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-mono text-sm text-slate-300 transition-colors hover:border-teal/50 hover:text-teal-light"
          >
            <Icon name="github" className="h-4 w-4" />
            View GitHub
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
