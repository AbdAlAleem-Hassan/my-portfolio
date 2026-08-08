import Icon from './Icons';
import ApiMock from './ApiMock';

export default function ProjectCard({ project }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card/50 transition-all hover:-translate-y-1 hover:border-teal/40 hover:shadow-glow">
      <div className="relative h-48 w-full overflow-hidden border-b border-border bg-surface">
        {project.kind === 'screenshot' ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <ApiMock />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">{project.name}</h3>
            <p className="mt-0.5 font-mono text-xs text-teal-light">{project.subtitle}</p>
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.name} on GitHub`}
              className="shrink-0 rounded-full border border-border p-2 text-muted transition-colors hover:border-teal/50 hover:text-teal-light"
            >
              <Icon name="external" className="h-4 w-4" />
            </a>
          )}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-4 space-y-2">
          {project.points.slice(0, 2).map((pt, i) => (
            <li key={i} className="flex gap-2 text-[13px] leading-relaxed text-slate-400">
              <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-light" />
              {pt}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-border bg-surface px-2 py-1 font-mono text-[11px] text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
