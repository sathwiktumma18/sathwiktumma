import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X, Layers } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { GlassTiltCard } from './GlassTiltCard';

const CATEGORIES = ['All', 'Open Source', 'AI & Agents', 'Full-Stack', 'Freelance'] as const;

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="relative z-10 px-4 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#C8FF00]">
              01 / Selected Works &amp; Live Deployments
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              BUILT TO{' '}
              <span className="text-outline-volt">SHIP</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="liquid-glass-pill flex flex-wrap gap-1.5 rounded-full p-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-all ${
                  activeFilter === cat
                    ? 'bg-[#C8FF00] font-bold text-[#050507]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Tilt Project Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
              >
                <GlassTiltCard
                  onClick={() => setSelectedProject(project)}
                  cursorLabel="INSPECT"
                  glowColor={`${project.accent}25`}
                  className="group h-full cursor-pointer p-6 sm:p-8"
                >
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      {/* Top row */}
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-semibold tracking-widest text-zinc-400">
                          {project.number} · {project.category.toUpperCase()}
                        </span>
                        {project.badge && (
                          <span
                            className="rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                            style={{
                              borderColor: `${project.accent}55`,
                              color: project.accent,
                              backgroundColor: `${project.accent}12`,
                            }}
                          >
                            {project.badge}
                          </span>
                        )}
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="mt-4 font-display text-2xl font-bold text-white transition-colors group-hover:text-[#C8FF00] sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-zinc-400">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      {/* Stack Pills */}
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Footer Links */}
                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                        <div className="flex items-center gap-3">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              data-cursor="LIVE"
                              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#C8FF00] hover:text-black"
                            >
                              <span>Live App</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            data-cursor="CODE"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Repo</span>
                          </a>
                        </div>

                        <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 group-hover:text-[#C8FF00]">
                          Details
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </GlassTiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* iPhone Liquid Glass Project Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass relative w-full max-w-2xl rounded-3xl p-6 sm:p-8"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:bg-white/15 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-widest text-[#C8FF00]">
                {selectedProject.number} · {selectedProject.category}
              </span>
              <h3 className="mt-2 font-display text-3xl font-extrabold text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-zinc-400">
                {selectedProject.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-zinc-200 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <Layers className="h-3.5 w-3.5 text-[#C8FF00]" />
                  <span>Architecture &amp; Key Highlights</span>
                </div>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8FF00]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-6 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#050507] transition-transform hover:scale-105"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:bg-white/15"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
