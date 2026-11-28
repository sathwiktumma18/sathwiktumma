import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Cpu, Terminal } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';
import { GlassTiltCard } from './GlassTiltCard';

export const AboutAndSkills: React.FC = () => {
  return (
    <section id="about" className="relative z-10 px-4 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#C8FF00]">
            02 / Craft, Research &amp; Arsenal
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            ENGINEERING <span className="text-outline">DEPTH</span>
          </h2>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Portrait + Published Research Highlight */}
          <div className="space-y-6 lg:col-span-5">
            <GlassTiltCard cursorLabel="ABOUT" className="p-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#09090D]">
                <img
                  src="/images/about-portrait.jpg"
                  alt="Sathwik Tumma Thinking"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </GlassTiltCard>

            {/* Peer-Reviewed Research Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="liquid-glass rounded-3xl p-6"
            >
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
                <BookOpen className="h-4 w-4" />
                <span>Peer-Reviewed Publication</span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                AGENTI — Multi-Agent AI Farm Advisory System
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                Published research paper in the{' '}
                <span className="font-medium text-white">
                  Journal of Computer and Electrical Sciences
                </span>
                , combining multi-agent LLM reasoning, multilingual Web Speech voice I/O, and live
                production deployment.
              </p>
            </motion.div>
          </div>

          {/* Right: Bio + Bento Skills Grid */}
          <div className="space-y-6 lg:col-span-7">
            <div className="liquid-glass rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#C8FF00]">
                <Terminal className="h-4 w-4" />
                <span>Who I Am</span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-zinc-200 sm:text-lg">
                I&apos;m a <span className="font-semibold text-white">2026 B.Tech CSE graduate</span>{' '}
                and <span className="font-semibold text-[#C8FF00]">Software Engineer at Vishmuka</span>,
                contributing to the open-source{' '}
                <span className="font-semibold text-white">PortaD</span> project. I believe in{' '}
                <em>wide coding</em> — owning the entire stack from 3D WebGL interfaces and React
                architectures to FastAPI/Node backends, PostgreSQL schemas, and Agentic AI pipelines.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Beyond full-time engineering, I evaluate frontier AI models at Outlier.ai (99%+
                accuracy across English &amp; Hindi tasks), ship custom production websites for real
                clients (32 Dental Care, V-Creations), and mentor/build custom software projects.
                Fluent in Telugu, English, and Hindi.
              </p>
            </div>

            {/* Bento Skills */}
            <div className="grid gap-4 sm:grid-cols-2">
              {SKILLS.map((group, idx) => (
                <motion.div
                  key={group.group}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className={`liquid-glass rounded-3xl p-5 ${
                    idx === SKILLS.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C8FF00]">
                      {group.group}
                    </span>
                    <Cpu className="h-3.5 w-3.5 text-zinc-500" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200 transition-colors hover:border-[#C8FF00]/50 hover:text-[#C8FF00]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
