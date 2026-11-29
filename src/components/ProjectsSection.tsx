import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers, Terminal, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { GlassTiltCard } from './GlassTiltCard';

const CATEGORIES = ['All', 'Open Source', 'AI & Agents', 'Full-Stack', 'Freelance'] as const;

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [drawerProject, setDrawerProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const activeProject =
    filteredProjects.find((p) => p.id === activeProjectId) || filteredProjects[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerProject]);

  return (
    <section id="work" className="relative z-10 px-4 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header + Animated Filter Tabs */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-6xl">
              Selected <span className="font-serif italic font-normal text-[#E86F2C]">Works</span>
            </h2>
            <p className="max-w-lg text-sm text-[#ABA398] sm:text-base">
              Production software shipped across open-source tooling, multi-agent AI research, and full-stack cloud systems.
            </p>
          </div>

          {/* Scroll-safe filter pills */}
          <div className="atelier-pill flex max-w-full flex-wrap gap-1 rounded-2xl p-1.5 sm:rounded-full">
            {CATEGORIES.map((cat) => {
              const selected = activeFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveFilter(cat)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    selected ? 'text-[#0A0908]' : 'text-[#ABA398] hover:text-[#F4EFE6]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#E86F2C]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Exhibition Stage */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Interactive Project Index Rows */}
          <div className="divide-y divide-[#F4EFE6]/10 border-y border-[#F4EFE6]/10 lg:col-span-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => {
                const isSelected = activeProject?.id === project.id;
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    onMouseEnter={() => setActiveProjectId(project.id)}
                    onClick={() => {
                      setActiveProjectId(project.id);
                      setDrawerProject(project);
                    }}
                    data-cursor="OPEN"
                    className={`group relative cursor-pointer px-3 py-5 transition-colors sm:px-5 sm:py-6 ${
                      isSelected ? 'bg-[#13110F]/90' : 'hover:bg-[#13110F]/45'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="project-active-bar"
                        className="absolute inset-y-3 left-0 w-[3px] rounded-full bg-[#E86F2C]"
                      />
                    )}

                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs tabular-nums text-[#ABA398]">
                            {project.number}
                          </span>
                          <span className="text-xs font-medium text-[#E86F2C]">
                            {project.category}
                          </span>
                          <span className="font-mono text-[11px] text-[#706960]">
                            · {project.year}
                          </span>
                          {project.badge && (
                            <span className="rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] px-2.5 py-0.5 text-[11px] text-[#F4EFE6]">
                              {project.badge}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display text-xl font-bold text-[#F4EFE6] transition-colors group-hover:text-[#E86F2C] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="line-clamp-2 text-xs leading-relaxed text-[#ABA398] sm:text-sm">
                          {project.subtitle}
                        </p>

                        {/* Compact Mobile Action Strip */}
                        <div className="flex flex-wrap items-center gap-2 pt-2 lg:hidden">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 rounded-full bg-[#F4EFE6] px-3 py-1 text-[11px] font-semibold text-[#0A0908]"
                            >
                              <span>Live</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-full border border-[#F4EFE6]/15 px-3 py-1 text-[11px] text-[#F4EFE6]"
                          >
                            <Github className="h-3 w-3" />
                            <span>Repo</span>
                          </a>
                          <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#E86F2C]">
                            Case study
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>

                      <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F4EFE6]/15 text-[#ABA398] transition-all group-hover:rotate-45 group-hover:border-[#E86F2C] group-hover:bg-[#E86F2C] group-hover:text-[#0A0908] lg:flex">
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Right: Sticky Desktop 3D Preview Stage */}
          {activeProject && (
            <div className="hidden lg:sticky lg:top-28 lg:col-span-6 lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  <GlassTiltCard
                    onClick={() => setDrawerProject(activeProject)}
                    cursorLabel="INSPECT"
                    glowColor={`${activeProject.accent}24`}
                    className="cursor-pointer p-7"
                  >
                    {/* Simulated Production Window Chrome */}
                    <div className="mb-6 overflow-hidden rounded-2xl border border-[#F4EFE6]/10 bg-[#0A0908]/90">
                      <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 bg-[#13110F] px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-[#E86F2C]/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#F4EFE6]/20" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[#7FA3B8]/40" />
                        </div>
                        <span className="truncate font-mono text-[11px] text-[#ABA398]">
                          {activeProject.liveUrl
                            ? activeProject.liveUrl.replace('https://', '')
                            : activeProject.githubUrl.replace('https://', '')}
                        </span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: activeProject.accent }}
                        />
                      </div>

                      <div className="space-y-4 p-5">
                        <div className="flex items-center justify-between">
                          <span
                            className="font-mono text-xs font-medium"
                            style={{ color: activeProject.accent }}
                          >
                            {activeProject.number} / {activeProject.category}
                          </span>
                          <span className="font-mono text-xs text-[#ABA398]">
                            {activeProject.year}
                          </span>
                        </div>

                        <h4 className="font-display text-3xl font-bold text-[#F4EFE6]">
                          {activeProject.title}
                        </h4>

                        <div className="flex items-start gap-2.5 rounded-xl border border-[#F4EFE6]/10 bg-[#13110F] p-3.5 font-mono text-xs text-[#F4EFE6]/85">
                          <Terminal
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: activeProject.accent }}
                          />
                          <span>{activeProject.architectureNote}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#ABA398]">
                      {activeProject.description}
                    </p>

                    {/* Key Highlights */}
                    <ul className="mt-5 space-y-2 border-t border-[#F4EFE6]/10 pt-5 text-xs text-[#F4EFE6]/90">
                      {activeProject.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: activeProject.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Stack */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#F4EFE6]/10 bg-[#1B1815] px-3 py-1 font-mono text-[11px] text-[#F4EFE6]/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Stage Actions */}
                    <div className="mt-6 flex items-center justify-between border-t border-[#F4EFE6]/10 pt-5">
                      <div className="flex items-center gap-3">
                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            data-cursor="LIVE"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#F4EFE6] px-4 py-2 text-xs font-semibold text-[#0A0908] transition-colors hover:bg-[#E86F2C]"
                          >
                            <span>Launch Live</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          data-cursor="CODE"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#F4EFE6]/20 px-4 py-2 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#F4EFE6]/50"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Source</span>
                        </a>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#E86F2C]">
                        Full Brief
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </GlassTiltCard>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Opening / Closing Architectural Slide-Over Case Study Drawer */}
      <AnimatePresence>
        {drawerProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerProject(null)}
            className="fixed inset-0 z-50 flex items-end justify-end bg-[#0A0908]/80 backdrop-blur-md sm:items-stretch"
          >
            <motion.aside
              initial={{ x: '100%', y: 0 }}
              animate={{ x: 0, y: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="atelier-glass flex max-h-[92dvh] w-full flex-col justify-between overflow-y-auto rounded-t-3xl p-6 sm:max-h-none sm:h-full sm:max-w-xl sm:rounded-none sm:rounded-l-3xl sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#F4EFE6]/10 pb-5">
                  <span
                    className="font-mono text-xs font-semibold uppercase tracking-wider"
                    style={{ color: drawerProject.accent }}
                  >
                    {drawerProject.number} · {drawerProject.category} · {drawerProject.year}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerProject(null)}
                    aria-label="Close case study drawer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] text-[#F4EFE6] transition-colors hover:border-[#E86F2C] hover:text-[#E86F2C]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-6 font-display text-3xl font-bold text-[#F4EFE6] sm:text-4xl">
                  {drawerProject.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#ABA398]">
                  {drawerProject.subtitle}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-[#F4EFE6]/90 sm:text-base">
                  {drawerProject.description}
                </p>

                <div className="mt-6 rounded-2xl border border-[#F4EFE6]/10 bg-[#0A0908]/70 p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-xs text-[#ABA398]">
                    <Terminal className="h-3.5 w-3.5 text-[#E86F2C]" />
                    <span>System Pipeline</span>
                  </div>
                  <p className="font-mono text-xs leading-relaxed text-[#F4EFE6]">
                    {drawerProject.architectureNote}
                  </p>
                </div>

                <div className="mt-6 rounded-2xl border border-[#F4EFE6]/10 bg-[#13110F]/75 p-5">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#F4EFE6]">
                    <Layers className="h-4 w-4 text-[#E86F2C]" />
                    <span>Key Engineering Highlights</span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#ABA398]">
                    {drawerProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: drawerProject.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {drawerProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] px-3 py-1 font-mono text-xs text-[#F4EFE6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[#F4EFE6]/10 pt-6">
                {drawerProject.liveUrl && (
                  <a
                    href={drawerProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E86F2C] px-5 py-3 text-xs font-semibold text-[#0A0908] transition-transform active:scale-95"
                  >
                    <span>Launch Live App</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={drawerProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#F4EFE6]/20 bg-[#13110F] px-5 py-3 text-xs font-semibold text-[#F4EFE6] transition-colors hover:border-[#F4EFE6]"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source</span>
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
