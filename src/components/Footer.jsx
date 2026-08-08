import { profile, contactInfo } from '../data';
import Icon from './Icons';

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
        <p className="font-display text-sm text-white">
          {profile.initials}
          <span className="text-teal">.</span>{' '}
          <span className="text-muted">© {new Date().getFullYear()} {profile.fullName}</span>
        </p>
        <div className="flex items-center gap-4">
          {contactInfo.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              aria-label={c.label}
              className="text-muted transition-colors hover:text-teal-light"
            >
              <Icon name={c.icon} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
