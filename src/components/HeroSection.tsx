import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ExternalLink, Github, Linkedin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GlassTiltCard } from './GlassTiltCard';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pb-16 pt-28 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12">
        {/* Left: Massive Kinetic Editorial Typography */}
        <div className="z-10 space-y-7 lg:col-span-7">
          {/* Live Role Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 backdrop-blur-xl"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF00] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C8FF00]" />
            </span>
            <span className="font-mono text-xs tracking-wide text-zinc-200">
              Software Engineer @{' '}
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#C8FF00] underline-offset-4 hover:underline"
              >
                Vishmuka
              </a>{' '}
              · Building{' '}
              <a
                href={PROFILE.openSourceUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-sky-400 underline-offset-4 hover:underline"
              >
                PortaD
              </a>{' '}
              Open Source
            </span>
          </motion.div>

          {/* Editorial Display Heading */}
          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-mono text-xs uppercase tracking-[0.28em] text-[#C8FF00]"
            >
              2026 CSE Graduate · Published AI Researcher
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-7xl xl:text-[5.5rem]"
            >
              SATHWIK
              <br />
              <span className="text-outline hover:text-outline-volt transition-all duration-300">
                TUMMA
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            {PROFILE.bio}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#work"
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#C8FF00] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#050507] shadow-[0_0_35px_rgba(200,255,0,0.3)] transition-all hover:scale-105"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="GITHUB"
              className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-white transition-all hover:border-[#C8FF00]/60 hover:text-[#C8FF00]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="LINKEDIN"
              className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-white transition-all hover:border-[#38BDF8]/60 hover:text-[#38BDF8]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </motion.div>

          {/* Compact Stats Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 gap-4 pt-6 sm:grid-cols-4"
          >
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5 backdrop-blur-md"
              >
                <div className="font-display text-2xl font-bold text-[#C8FF00] sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D Tilt Liquid Glass Studio Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="z-10 flex justify-center lg:col-span-5"
        >
          <GlassTiltCard
            cursorLabel="SATHWIK"
            className="w-full max-w-md p-3"
            glowColor="rgba(200, 255, 0, 0.2)"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#09090D]">
              <img
                src="/images/hero-portrait.jpg"
                alt="Sathwik Tumma Studio Portrait"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
              />
              {/* Bottom Liquid Glass Overlay Card */}
              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-black/55 p-4 backdrop-blur-2xl">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#C8FF00]">
                      <Sparkles className="h-3 w-3" />
                      <span>Active · Vijayawada / Remote</span>
                    </div>
                    <p className="mt-1 font-display text-base font-bold text-white">
                      Full-Stack · Agentic AI · 3D Web
                    </p>
                  </div>
                  <a
                    href={PROFILE.openSourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#C8FF00] hover:text-black"
                    title="PortaD Open Source"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </GlassTiltCard>
        </motion.div>
      </div>
    </section>
  );
};
