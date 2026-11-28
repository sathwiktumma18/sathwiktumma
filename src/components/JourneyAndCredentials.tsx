import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, ExternalLink, GraduationCap, ShieldCheck } from 'lucide-react';
import { CERTIFICATES, EDUCATION, EXPERIENCES } from '../data/portfolioData';
import { GlassTiltCard } from './GlassTiltCard';

const CERT_FILTERS = ['All', 'AI & Cloud', 'Data & BI', 'Security', 'Full-Stack'] as const;

export const JourneyAndCredentials: React.FC = () => {
  const [certFilter, setCertFilter] = useState<string>('All');

  const filteredCerts =
    certFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  return (
    <>
      {/* Experience & Education Section */}
      <section id="journey" className="relative z-10 px-4 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#C8FF00]">
              03 / Experience &amp; Education
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              THE <span className="text-outline-volt">TRAJECTORY</span>
            </h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Experience Timeline */}
            <div className="space-y-4 lg:col-span-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
                <Briefcase className="h-4 w-4 text-[#C8FF00]" />
                <span>Engineering &amp; Internships</span>
              </div>

              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={`${exp.company}-${exp.role}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className={`liquid-glass rounded-3xl p-6 ${
                    exp.isCurrent ? 'border-[#C8FF00]/40' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <div className="mt-0.5 flex items-center gap-2 font-mono text-xs text-[#C8FF00]">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span>{exp.company}</span>
                        )}
                        <span className="text-zinc-500">·</span>
                        <span className="text-zinc-400">{exp.type}</span>
                      </div>
                    </div>

                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-300">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {exp.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-zinc-400">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C8FF00]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Education Column */}
            <div className="space-y-4 lg:col-span-5">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
                <GraduationCap className="h-4 w-4 text-[#38BDF8]" />
                <span>Academic Foundation</span>
              </div>

              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="liquid-glass rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#38BDF8]">{edu.period}</span>
                    <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-white">
                      {edu.score}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">{edu.institution}</p>
                  {edu.highlight && (
                    <p className="mt-3 rounded-xl border border-[#C8FF00]/25 bg-[#C8FF00]/5 p-3 text-xs text-zinc-200">
                      {edu.highlight}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Credentials Vault */}
      <section id="credentials" className="relative z-10 px-4 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#C8FF00]">
                04 / Certifications &amp; Verified Skills
              </p>
              <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                CREDENTIALS <span className="text-outline">VAULT</span>
              </h2>
            </div>

            <div className="liquid-glass-pill flex flex-wrap gap-1.5 rounded-full p-1.5">
              {CERT_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setCertFilter(f)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
                    certFilter === f
                      ? 'bg-[#C8FF00] font-bold text-[#050507]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert) => (
              <GlassTiltCard
                key={cert.title}
                cursorLabel="CREDENTIAL"
                glowColor={cert.highlight ? 'rgba(200,255,0,0.2)' : 'rgba(56,189,248,0.16)'}
                className="p-6"
              >
                <div className="flex h-full flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#C8FF00]">
                        {cert.highlight ? (
                          <ShieldCheck className="h-4 w-4" />
                        ) : (
                          <Award className="h-4 w-4 text-sky-400" />
                        )}
                        {cert.category}
                      </span>
                      <span className="font-mono text-xs text-zinc-400">{cert.date}</span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">{cert.issuer}</p>

                    {cert.credentialId && (
                      <p className="mt-2 inline-block rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassTiltCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
