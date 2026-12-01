import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ChevronLeft, ChevronRight, ExternalLink, Github, Instagram, Linkedin } from 'lucide-react';
import { PORTRAIT_CARDS, PROFILE } from '../data/portfolioData';
import { ResumeActionButtons } from './ResumeControls';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const cycleNext = () => setActiveIndex((prev) => (prev + 1) % PORTRAIT_CARDS.length);
  const cyclePrev = () =>
    setActiveIndex((prev) => (prev - 1 + PORTRAIT_CARDS.length) % PORTRAIT_CARDS.length);

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-x-hidden px-4 pb-16 pt-24 sm:px-8 sm:pt-28 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Editorial Kinetic Typography */}
        <div className="z-10 space-y-6 lg:col-span-7">
          {/* Status Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#F4EFE6]/[0.12] bg-[#13110F]/85 px-3.5 py-2 backdrop-blur-xl sm:px-4"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#E86F2C]" />
            <span className="text-xs leading-snug text-[#ABA398]">
              Open to Full-Time, Freelance &amp; OSS · Software Engineer at{' '}
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#F4EFE6] underline decoration-[#E86F2C]/60 underline-offset-4 hover:text-[#E86F2C]"
              >
                Vishmuka
              </a>{' '}
              (
              <a
                href={PROFILE.openSourceUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#7FA3B8] underline decoration-[#7FA3B8]/50 underline-offset-4 hover:text-[#F4EFE6]"
              >
                PortaD
              </a>
              )
            </span>
          </motion.div>

          {/* Masked Editorial Headline */}
          <div className="space-y-1">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.78, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.85rem,11.5vw,5.85rem)] font-bold leading-[0.94] tracking-[-0.03em] text-[#F4EFE6]"
              >
                Sathwik{' '}
                <span className="font-serif italic font-normal text-[#E86F2C]">Tumma</span>
              </motion.h1>
            </div>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(1.25rem,4.5vw,2.1rem)] font-medium tracking-[-0.02em] text-[#ABA398]"
              >
                Full-stack software, AI agents &amp; automation builder.
              </motion.p>
            </div>
          </div>

          {/* Concise Narrative */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26 }}
            className="max-w-xl text-sm leading-relaxed text-[#ABA398] sm:text-base"
          >
            {PROFILE.bio}
          </motion.p>

          {/* Primary + Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#work"
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F4EFE6] px-6 py-3 text-xs font-semibold text-[#0A0908] transition-transform hover:bg-[#E86F2C] active:scale-95 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              data-cursor="GITHUB"
              className="atelier-pill inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#E86F2C]/60 hover:text-[#E86F2C] sm:px-5 sm:py-3.5"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor="LINKEDIN"
              className="atelier-pill inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#7FA3B8]/60 hover:text-[#7FA3B8] sm:px-5 sm:py-3.5"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
              data-cursor="INSTA"
              className="atelier-pill inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#E86F2C]/60 hover:text-[#E86F2C] sm:px-5 sm:py-3.5"
            >
              <Instagram className="h-4 w-4" />
              <span>Instagram</span>
            </a>

            <ResumeActionButtons onView={onOpenResume} />
          </motion.div>

          {/* Hairline Architectural Telemetry Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.44 }}
            className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#F4EFE6]/10 pt-6 sm:grid-cols-4"
          >
            {PROFILE.stats.map((stat) => (
              <div key={stat.label} className="space-y-0.5">
                <div className="font-display text-2xl font-bold tabular-nums text-[#F4EFE6] sm:text-3xl">
                  {stat.value}
                </div>
                <div className="text-xs text-[#ABA398]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Interactive 3D Fanned Real-Photo Deck */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="z-10 flex flex-col items-center lg:col-span-5 lg:items-end"
        >
          <div className="w-full max-w-[290px] pr-2 sm:max-w-[375px] sm:pr-0">
            {/* Stacked Deck Container */}
            <div
              className="relative aspect-[3/4] w-full select-none"
              data-cursor="CYCLE"
            >
              <AnimatePresence initial={false} mode="popLayout">
                {PORTRAIT_CARDS.map((card, idx) => {
                  const offset =
                    (idx - activeIndex + PORTRAIT_CARDS.length) % PORTRAIT_CARDS.length;
                  const isFront = offset === 0;
                  const rotation = offset === 0 ? 0 : offset === 1 ? 3.5 : offset === 2 ? -3 : 2;
                  const translateX = offset * 7;
                  const translateY = offset * 7;
                  const scale = 1 - offset * 0.045;
                  const zIndex = PORTRAIT_CARDS.length - offset;

                  return (
                    <motion.div
                      key={card.id}
                      style={{
                        zIndex,
                        transformOrigin: 'center bottom',
                      }}
                      initial={{ scale: 0.92, opacity: 0, y: 20 }}
                      animate={{
                        scale,
                        x: isFront ? 0 : translateX,
                        y: isFront ? 0 : translateY,
                        rotate: rotation,
                        opacity: offset > 2 ? 0.45 : 1,
                      }}
                      exit={{
                        x: -220,
                        opacity: 0,
                        rotate: -12,
                        transition: { duration: 0.25 },
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      drag={isFront ? 'x' : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.45}
                      onDragEnd={(_, info) => {
                        if (Math.abs(info.offset.x) > 55) {
                          cycleNext();
                        }
                      }}
                      onClick={() => isFront && cycleNext()}
                      className={`atelier-glass absolute inset-0 overflow-hidden rounded-[1.75rem] p-2.5 ${
                        isFront ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                      }`}
                    >
                      <div className="relative h-full w-full overflow-hidden rounded-[1.35rem] bg-[#13110F]">
                        <img
                          src={card.src}
                          alt={card.alt}
                          draggable={false}
                          style={{ objectPosition: card.objectPosition || 'center 25%' }}
                          className="editorial-photo h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0908]/90 via-[#0A0908]/45 to-transparent" />

                        {/* Real Photo Caption Strip */}
                        <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 rounded-2xl border border-[#F4EFE6]/[0.14] bg-[#0A0908]/75 px-3.5 py-2.5 backdrop-blur-xl">
                          <div className="min-w-0">
                            <p className="truncate font-mono text-[10px] uppercase tracking-wider text-[#E86F2C]">
                              {card.location}
                            </p>
                            <p className="truncate text-xs font-medium text-[#F4EFE6]">
                              {card.caption}
                            </p>
                          </div>
                          <a
                            href={PROFILE.openSourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title="PortaD Open Source"
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] text-[#F4EFE6] transition-colors hover:border-[#E86F2C] hover:text-[#E86F2C]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Interactive Deck Controls */}
            <div className="mt-5 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                {PORTRAIT_CARDS.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show photo ${idx + 1}: ${c.location}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-7 bg-[#E86F2C]'
                        : 'w-2 bg-[#F4EFE6]/25 hover:bg-[#F4EFE6]/50'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] tabular-nums text-[#ABA398]">
                  0{activeIndex + 1} / 0{PORTRAIT_CARDS.length}
                </span>
                <button
                  type="button"
                  onClick={cyclePrev}
                  aria-label="Previous photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F4EFE6]/15 bg-[#13110F] text-[#F4EFE6] transition-colors hover:border-[#E86F2C]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={cycleNext}
                  aria-label="Next photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F4EFE6]/15 bg-[#13110F] text-[#F4EFE6] transition-colors hover:border-[#E86F2C]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
