import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Award, Briefcase, ExternalLink, GraduationCap, ShieldCheck } from 'lucide-react';
import { CERTIFICATES, EDUCATION, EXPERIENCES } from '../data/portfolioData';

const CERT_FILTERS = ['All', 'AI & Cloud', 'Data & BI', 'Security', 'Full-Stack'] as const;

export const JourneyAndCredentials: React.FC = () => {
  const [certFilter, setCertFilter] = useState<string>('All');
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const filteredCerts =
    certFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === certFilter);

  return (
    <>
      {/* Experience & Education Chapter */}
      <section id="journey" className="relative z-10 overflow-x-hidden px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 space-y-3">
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-6xl">
              Journey &amp; <span className="font-serif italic font-normal text-[#E86F2C]">Milestones</span>
            </h2>
            <p className="max-w-xl text-sm text-[#ABA398] sm:text-base">
              Full-time engineering, 5 industry internships across Agentic AI &amp; AppSec, and academic foundations.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Scroll-Animated Experience Spine */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ABA398]">
                <Briefcase className="h-4 w-4 text-[#E86F2C]" />
                <span>Experience &amp; Internships</span>
              </div>

              <div ref={timelineRef} className="relative pl-6 sm:pl-8">
                {/* Static Subtle Track */}
                <div className="absolute bottom-2 left-1.5 top-2 w-[2px] bg-[#F4EFE6]/10" />
                {/* Scroll-Animated Copper Beam */}
                <motion.div
                  style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
                  className="absolute bottom-2 left-1.5 top-2 w-[2px] bg-[#E86F2C]"
                />

                <div className="space-y-6">
                  {EXPERIENCES.map((exp, idx) => (
                    <motion.div
                      key={`${exp.company}-${exp.role}`}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.04 }}
                      className="relative"
                    >
                      {/* Spine Node */}
                      <span
                        className={`absolute -left-[1.48rem] top-6 h-3 w-3 rounded-full border-2 border-[#0A0908] sm:-left-[1.98rem] ${
                          exp.isCurrent ? 'bg-[#E86F2C]' : 'bg-[#7FA3B8]'
                        }`}
                      />

                      <div
                        className={`atelier-glass rounded-3xl p-5 sm:p-6 ${
                          exp.isCurrent ? 'border-[#E86F2C]/40' : ''
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg font-bold text-[#F4EFE6] sm:text-xl">
                              {exp.role}
                            </h3>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#E86F2C]">
                              {exp.companyUrl ? (
                                <a
                                  href={exp.companyUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 font-medium hover:underline"
                                >
                                  <span>{exp.company}</span>
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              ) : (
                                <span className="font-medium">{exp.company}</span>
                              )}
                              <span className="text-[#706960]">·</span>
                              <span className="text-[#ABA398]">{exp.type}</span>
                            </div>
                          </div>

                          <span className="rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] px-3 py-1 font-mono text-[11px] tabular-nums text-[#F4EFE6]">
                            {exp.period}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-[#ABA398]">
                          {exp.summary}
                        </p>
                        <ul className="mt-3 space-y-1.5 text-xs text-[#F4EFE6]/80">
                          {exp.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#E86F2C]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Academic Foundation */}
            <div className="lg:col-span-5">
              <div className="mb-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ABA398]">
                <GraduationCap className="h-4 w-4 text-[#7FA3B8]" />
                <span>Education</span>
              </div>

              <div className="divide-y divide-[#F4EFE6]/10 rounded-3xl border border-[#F4EFE6]/10 bg-[#13110F]/80 p-6 backdrop-blur-xl">
                {EDUCATION.map((edu, idx) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.06 }}
                    className="py-5 first:pt-1 last:pb-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#7FA3B8]">{edu.period}</span>
                      <span className="rounded-full bg-[#1B1815] px-3 py-1 font-mono text-xs font-semibold tabular-nums text-[#F4EFE6]">
                        {edu.score}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-lg font-bold text-[#F4EFE6]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[#ABA398]">{edu.institution}</p>
                    {edu.highlight && (
                      <p className="mt-3 rounded-2xl border border-[#E86F2C]/25 bg-[#E86F2C]/10 p-3 text-xs leading-relaxed text-[#F4EFE6]">
                        {edu.highlight}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Archive */}
      <section id="credentials" className="relative z-10 overflow-x-hidden px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="space-y-3">
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-6xl">
                Credentials <span className="font-serif italic font-normal text-[#E86F2C]">Archive</span>
              </h2>
              <p className="max-w-lg text-sm text-[#ABA398] sm:text-base">
                11 verified certifications spanning Agentic AI, Cloud Architecture, BI Analytics, and Web Security.
              </p>
            </div>

            <div className="atelier-pill flex max-w-full flex-wrap gap-1 rounded-2xl p-1.5 sm:rounded-full">
              {CERT_FILTERS.map((f) => {
                const selected = certFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setCertFilter(f)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      selected ? 'text-[#0A0908]' : 'text-[#ABA398] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#F4EFE6]"
                      />
                    )}
                    <span className="relative z-10">{f}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCerts.map((cert) => (
                <motion.div
                  key={cert.title}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                  className="atelier-glass flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[#E86F2C]/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#E86F2C]">
                        {cert.highlight ? (
                          <ShieldCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Award className="h-3.5 w-3.5 text-[#7FA3B8]" />
                        )}
                        {cert.category}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#706960]">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-base font-bold leading-snug text-[#F4EFE6]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#ABA398]">{cert.issuer}</p>

                    {cert.credentialId && (
                      <p className="mt-2.5 inline-block rounded-lg border border-[#F4EFE6]/10 bg-[#0A0908]/60 px-2.5 py-0.5 font-mono text-[11px] text-[#F4EFE6]/85">
                        ID: {cert.credentialId}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#F4EFE6]/10 pt-3">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-[#1B1815] px-2.5 py-0.5 font-mono text-[11px] text-[#ABA398]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
};
