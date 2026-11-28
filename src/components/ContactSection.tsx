import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GlassTiltCard } from './GlassTiltCard';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const copyText = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative z-10 px-4 pb-20 pt-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="liquid-glass overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Info + Portrait */}
            <div className="space-y-6 lg:col-span-6">
              <div className="flex items-center gap-5">
                <GlassTiltCard className="h-24 w-24 shrink-0 rounded-2xl p-1 sm:h-28 sm:w-28">
                  <img
                    src="/images/contact-portrait.jpg"
                    alt="Sathwik Tumma"
                    className="h-full w-full rounded-xl object-cover"
                  />
                </GlassTiltCard>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#C8FF00]">
                    05 / Let&apos;s Collaborate
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-extrabold text-white sm:text-5xl">
                    SAY HELLO.
                  </h2>
                </div>
              </div>

              <p className="max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
                Open to impactful Full-Stack, AI/ML &amp; Software Engineering opportunities,
                open-source collaborations, and select freelance builds. Let&apos;s ship something
                remarkable.
              </p>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, 'email')}
                  data-cursor="COPY"
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-left transition-colors hover:border-[#C8FF00]/50"
                >
                  <span className="flex items-center gap-3 text-sm text-zinc-200">
                    <Mail className="h-4 w-4 text-[#C8FF00]" />
                    <span>{PROFILE.email}</span>
                  </span>
                  {copied === 'email' ? (
                    <Check className="h-4 w-4 text-[#C8FF00]" />
                  ) : (
                    <Copy className="h-4 w-4 text-zinc-500" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyText(PROFILE.phone, 'phone')}
                  data-cursor="COPY"
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-left transition-colors hover:border-[#C8FF00]/50"
                >
                  <span className="flex items-center gap-3 text-sm text-zinc-200">
                    <Phone className="h-4 w-4 text-[#C8FF00]" />
                    <span>{PROFILE.phone}</span>
                  </span>
                  {copied === 'phone' ? (
                    <Check className="h-4 w-4 text-[#C8FF00]" />
                  ) : (
                    <Copy className="h-4 w-4 text-zinc-500" />
                  )}
                </button>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-zinc-300">
                  <MapPin className="h-4 w-4 text-sky-400" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs text-white hover:text-[#C8FF00]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs text-white hover:text-[#38BDF8]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-6">
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-[#C8FF00]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-[#C8FF00]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your role, project, or collaboration idea..."
                  className="w-full resize-none rounded-2xl border border-white/15 bg-black/40 px-4 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-[#C8FF00]"
                />
              </div>

              <button
                type="submit"
                data-cursor="SEND"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C8FF00] px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-[#050507] transition-transform hover:scale-[1.01]"
              >
                <Send className="h-4 w-4" />
                <span>{sent ? 'Opening Mail Client...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Minimal Editorial Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 font-mono text-xs text-zinc-500 sm:flex-row">
          <span>© 2026 SATHWIK TUMMA · SOFTWARE ENGINEER @ VISHMUKA</span>
          <span>REACT · THREE.JS · LIQUID GLASS</span>
        </footer>
      </div>
    </section>
  );
};
