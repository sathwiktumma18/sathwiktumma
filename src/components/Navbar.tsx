import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText, Github, Instagram, Linkedin, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ResumeActionButtons } from './ResumeControls';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [activeId, setActiveId] = useState<string>('top');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = ['top', 'work', 'about', 'journey', 'credentials', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-5 sm:px-6"
      >
        <nav className="atelier-pill flex w-full max-w-4xl items-center justify-between gap-2 rounded-full px-3 py-2 sm:px-5 sm:py-2.5">
          {/* Brand */}
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 font-display text-base font-bold tracking-tight text-[#F4EFE6]"
            data-cursor="HOME"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E86F2C] font-mono text-xs font-semibold text-[#0A0908]">
              ST
            </span>
            <span className="hidden text-sm sm:inline">Sathwik Tumma</span>
          </a>

          {/* Desktop Chapter Links with Shared Layout Indicator */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const id = item.href.slice(1);
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-[#0A0908]' : 'text-[#ABA398] hover:text-[#F4EFE6]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F4EFE6]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={onOpenResume}
              data-cursor="RESUME"
              whileHover={{ y: -1, scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="hidden items-center gap-1.5 rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] px-3.5 py-2 text-xs font-medium text-[#F4EFE6] transition-colors hover:border-[#E86F2C] hover:text-[#E86F2C] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-[#E86F2C]" />
              <span>Resume</span>
            </motion.button>

            <a
              href="#contact"
              data-cursor="SAY HI"
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#E86F2C] px-3.5 py-2 text-xs font-semibold text-[#0A0908] transition-transform active:scale-95 sm:px-4"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/15 bg-[#1B1815] text-[#F4EFE6] transition-colors hover:border-[#E86F2C] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Full-Screen Curtain Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0908]/95 px-6 pb-10 pt-24 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-[#F4EFE6]/10 py-3 font-display text-3xl font-bold text-[#F4EFE6]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#E86F2C]">0{idx + 1}</span>
                </motion.a>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex justify-center">
                <ResumeActionButtons
                  compact
                  onView={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                />
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#F4EFE6]/15 bg-[#13110F] py-3 text-xs font-medium text-[#F4EFE6]"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#F4EFE6]/15 bg-[#13110F] py-3 text-xs font-medium text-[#F4EFE6]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#F4EFE6]/15 bg-[#13110F] py-3 text-xs font-medium text-[#F4EFE6]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </a>
              </div>
              <p className="text-center font-mono text-[11px] text-[#ABA398]">
                {PROFILE.email} · {PROFILE.phone}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
