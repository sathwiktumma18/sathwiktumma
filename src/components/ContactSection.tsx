import React, { useState } from 'react';
import { ArrowUp, Check, Copy, Github, Instagram, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GlassTiltCard } from './GlassTiltCard';
import { ResumeActionButtons } from './ResumeControls';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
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
    <section id="contact" className="relative z-10 overflow-x-hidden px-4 pb-16 pt-20 sm:px-8 sm:pt-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="atelier-glass overflow-hidden rounded-[2rem] p-5 sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Info + Real Portrait */}
            <div className="space-y-6 lg:col-span-6">
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                <GlassTiltCard className="h-24 w-24 shrink-0 rounded-2xl p-1 sm:h-28 sm:w-28">
                  <img
                    src="/images/sathwik-peaks.jpg"
                    alt="Sathwik Tumma in front of mountain peaks"
                    className="editorial-photo h-full w-full rounded-xl object-cover object-top"
                  />
                </GlassTiltCard>
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#F4EFE6] sm:text-5xl">
                    Let&apos;s <span className="font-serif italic font-normal text-[#E86F2C]">Build.</span>
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#ABA398] sm:text-sm">
                    Open to full-time roles, OSS &amp; freelance builds
                  </p>
                </div>
              </div>

              <p className="max-w-lg text-sm leading-relaxed text-[#ABA398] sm:text-base">
                Open to full-time fresher Software / AI Engineering roles, open-source collaborations, and freelance builds including AI automations, WhatsApp &amp; Telegram chatbots, and full-stack web apps.
              </p>

              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={() => copyText(PROFILE.email, 'email')}
                  data-cursor="COPY"
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#F4EFE6]/10 bg-[#0A0908]/60 px-4 py-3.5 text-left transition-colors hover:border-[#E86F2C]/50"
                >
                  <span className="flex min-w-0 items-center gap-3 text-sm text-[#F4EFE6]">
                    <Mail className="h-4 w-4 shrink-0 text-[#E86F2C]" />
                    <span className="truncate">{PROFILE.email}</span>
                  </span>
                  {copied === 'email' ? (
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#E86F2C]">
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </span>
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[#706960]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyText(PROFILE.phone, 'phone')}
                  data-cursor="COPY"
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#F4EFE6]/10 bg-[#0A0908]/60 px-4 py-3.5 text-left transition-colors hover:border-[#E86F2C]/50"
                >
                  <span className="flex items-center gap-3 font-mono text-sm tabular-nums text-[#F4EFE6]">
                    <Phone className="h-4 w-4 shrink-0 text-[#E86F2C]" />
                    <span>{PROFILE.phone}</span>
                  </span>
                  {copied === 'phone' ? (
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#E86F2C]">
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </span>
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[#706960]" />
                  )}
                </button>

                <div className="flex items-center gap-3 rounded-2xl border border-[#F4EFE6]/10 bg-[#0A0908]/60 px-4 py-3.5 text-sm text-[#ABA398]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#7FA3B8]" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="atelier-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#E86F2C] hover:text-[#E86F2C]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="atelier-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#7FA3B8] hover:text-[#7FA3B8]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="atelier-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#E86F2C] hover:text-[#E86F2C]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
              </div>

              <div className="pt-1">
                <ResumeActionButtons compact onView={onOpenResume} />
              </div>
            </div>

            {/* Right Contact Composer */}
            <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-6">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#ABA398]">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full rounded-2xl border border-[#F4EFE6]/15 bg-[#0A0908]/70 px-4 py-3.5 text-sm text-[#F4EFE6] placeholder-[#706960] outline-none transition-colors focus:border-[#E86F2C]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#ABA398]">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Enter your email ID"
                  className="w-full rounded-2xl border border-[#F4EFE6]/15 bg-[#0A0908]/70 px-4 py-3.5 text-sm text-[#F4EFE6] placeholder-[#706960] outline-none transition-colors focus:border-[#E86F2C]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#ABA398]">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your role, automation, chatbot, or software idea..."
                  className="w-full resize-none rounded-2xl border border-[#F4EFE6]/15 bg-[#0A0908]/70 px-4 py-3.5 text-sm text-[#F4EFE6] placeholder-[#706960] outline-none transition-colors focus:border-[#E86F2C]"
                />
              </div>

              <button
                type="submit"
                data-cursor="SEND"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#E86F2C] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#0A0908] transition-transform hover:bg-[#F59E0B] active:scale-[0.99]"
              >
                <Send className="h-4 w-4" />
                <span>{sent ? 'Opening Mail Client...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Closing Architectural Finale */}
        <footer className="mt-14 border-t border-[#F4EFE6]/10 pt-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="font-display text-xl font-bold tracking-tight text-[#F4EFE6]">
                Sathwik <span className="font-serif italic font-normal text-[#E86F2C]">Tumma</span>
              </p>
              <p className="font-mono text-xs text-[#706960]">
                © 2026 · Software Engineer at Vishmuka · Vijayawada
              </p>
            </div>

            <a
              href="#top"
              data-cursor="TOP"
              className="inline-flex items-center gap-2 rounded-full border border-[#F4EFE6]/15 bg-[#13110F] px-4 py-2 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#E86F2C] hover:text-[#E86F2C]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};
