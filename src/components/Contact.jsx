import { useState } from 'react';
import { contactInfo, profile } from '../data';
import Icon from './Icons';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative border-t border-border py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-teal-light">
            Get In Touch
          </p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s build <span className="italic text-teal">something reliable.</span>
          </h2>
          <p className="mt-4 text-muted">
            Have a role or project in mind? I&apos;d love to hear about it — send a message and
            let&apos;s talk through how we can work together.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-border bg-card/50 p-7"
          >
            <div>
              <label htmlFor="name" className="mb-2 block font-mono text-xs text-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your name..."
                className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-teal/60"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block font-mono text-xs text-muted">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-teal/60"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block font-mono text-xs text-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Your message..."
                className="w-full resize-none rounded-lg border border-border bg-surface px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-teal/60"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 font-display text-sm font-semibold text-base transition-transform hover:-translate-y-0.5 hover:shadow-glow"
            >
              {sent ? 'Opening your email app…' : 'Send Message'}
              <Icon name="send" className="h-4 w-4" />
            </button>
          </form>

          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card/50 p-7">
              <h3 className="font-display text-lg font-semibold text-white">Contact Information</h3>
              <div className="mt-5 space-y-4">
                {contactInfo.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.icon === 'mail' ? undefined : '_blank'}
                    rel="noreferrer"
                    className="flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-surface"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal-light">
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <p className="font-mono text-[11px] text-muted">{c.label}</p>
                      <p className="text-sm font-medium text-slate-200">{c.value}</p>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-teal/20 bg-teal/5 p-7">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal" />
                </span>
                <p className="font-display text-sm font-semibold text-white">Currently Available</p>
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">
                I&apos;m currently open to new opportunities — full-time roles or freelance .NET
                projects. If it involves clean architecture and real problems, let&apos;s talk.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
