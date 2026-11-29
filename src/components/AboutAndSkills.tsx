import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ExternalLink, Layers } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';
import { GlassTiltCard } from './GlassTiltCard';

export const AboutAndSkills: React.FC = () => {
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>(SKILLS[0].group);
  const [showAllMatrix, setShowAllMatrix] = useState<boolean>(false);

  const activeGroup = SKILLS.find((s) => s.group === selectedSkillGroup) || SKILLS[0];

  return (
    <section id="about" className="relative z-10 overflow-x-hidden px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 space-y-3">
          <h2 className="font-display text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-6xl">
            Craft &amp; <span className="font-serif italic font-normal text-[#E86F2C]">Research</span>
          </h2>
          <p className="max-w-xl text-sm text-[#ABA398] sm:text-base">
            From published multi-agent AI research to open-source TypeScript architecture and client deliveries.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clip-Path Revealed Real Photo + Published Paper */}
          <div className="space-y-6 lg:col-span-5">
            <motion.div
              initial={{ clipPath: 'inset(14% 0% 14% 0%)', opacity: 0.4 }}
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassTiltCard cursorLabel="REMOTE" className="p-2.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-[#13110F]">
                  <img
                    src="/images/sathwik-remote.jpg"
                    alt="Sathwik Tumma outdoors wearing tan pullover"
                    className="editorial-photo h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0908]/85 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-[#F4EFE6]/15 bg-[#0A0908]/75 px-3.5 py-2.5 backdrop-blur-md">
                    <span className="text-xs font-medium text-[#F4EFE6]">
                      Vijayawada, IN · Remote
                    </span>
                    <span className="font-mono text-[11px] text-[#E86F2C]">
                      Tel · Eng · Hin
                    </span>
                  </div>
                </div>
              </GlassTiltCard>
            </motion.div>

            {/* Peer-Reviewed Research Spotlight */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="atelier-glass rounded-3xl p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#7FA3B8]">
                  <BookOpen className="h-4 w-4" />
                  <span>Peer-Reviewed Publication</span>
                </span>
                <a
                  href="https://agriwise-ai.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#E86F2C] hover:underline"
                >
                  <span>Live App</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-[#F4EFE6]">
                AGENTI — Multi-Agent AI Farm Advisory System
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#ABA398]">
                Published in the{' '}
                <span className="font-medium text-[#F4EFE6]">
                  Journal of Computer and Electrical Sciences
                </span>
                . Orchestrates specialized LLM agents with regional Web Speech voice input and automated multilingual PDF diagnostics.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Narrative + Interactive Stack Explorer */}
          <div className="space-y-6 lg:col-span-7">
            <div className="atelier-glass rounded-3xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-[#F4EFE6] sm:text-lg">
                I graduated in Computer Science &amp; Engineering (April 2026) and currently work as a{' '}
                <span className="font-semibold text-[#E86F2C]">Software Engineer at Vishmuka</span>, contributing to the open-source{' '}
                <span className="font-semibold text-[#F4EFE6]">PortaD</span> portability ecosystem.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#ABA398] sm:text-base">
                I build the complete stack — interactive Three.js &amp; React interfaces up front, FastAPI/Node services and relational databases underneath, plus AI automations, WhatsApp &amp; Telegram chatbots, and production freelance launches for clinics and design studios. Alongside engineering, I evaluate frontier AI models at Outlier.ai at 99%+ accuracy and am actively open to full-time fresher software roles, freelance builds, and OSS collaborations.
              </p>
            </div>

            {/* Interactive Stack Explorer */}
            <div className="atelier-glass rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F4EFE6]/10 pb-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F4EFE6]">
                  <Layers className="h-4 w-4 text-[#E86F2C]" />
                  <span>Technical Arsenal</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllMatrix((prev) => !prev)}
                  className="rounded-full border border-[#F4EFE6]/15 px-3 py-1 text-xs font-medium text-[#ABA398] transition-colors hover:border-[#E86F2C] hover:text-[#F4EFE6]"
                >
                  {showAllMatrix ? 'Interactive View' : 'View Full Matrix'}
                </button>
              </div>

              {!showAllMatrix ? (
                <div className="mt-5 space-y-6">
                  {/* Tab Switcher */}
                  <div className="flex flex-wrap gap-1.5">
                    {SKILLS.map((group) => {
                      const active = group.group === selectedSkillGroup;
                      return (
                        <button
                          key={group.group}
                          type="button"
                          onClick={() => setSelectedSkillGroup(group.group)}
                          className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            active ? 'text-[#0A0908]' : 'bg-[#1B1815] text-[#ABA398] hover:text-[#F4EFE6]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="skill-tab-pill"
                              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                              className="absolute inset-0 rounded-full bg-[#F4EFE6]"
                            />
                          )}
                          <span className="relative z-10">{group.group}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Stack Details */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeGroup.group}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="space-y-4 rounded-2xl border border-[#F4EFE6]/10 bg-[#0A0908]/60 p-5"
                    >
                      <p className="text-sm text-[#ABA398]">{activeGroup.summary}</p>
                      <div className="flex flex-wrap gap-2">
                        {activeGroup.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] px-3.5 py-1.5 font-mono text-xs text-[#F4EFE6]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : (
                <div className="mt-5 divide-y divide-[#F4EFE6]/10">
                  {SKILLS.map((group) => (
                    <div key={group.group} className="py-4 first:pt-0 last:pb-0">
                      <div className="mb-2.5 flex items-baseline justify-between gap-2">
                        <h4 className="font-display text-sm font-semibold text-[#E86F2C]">
                          {group.group}
                        </h4>
                        <span className="hidden text-xs text-[#706960] sm:inline">
                          {group.items.length} tools
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#F4EFE6]/10 bg-[#1B1815] px-3 py-1 font-mono text-xs text-[#F4EFE6]/90"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
