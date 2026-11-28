import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav className="liquid-glass-pill flex w-full max-w-4xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-white"
          data-cursor="HOME"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8FF00] font-mono text-xs font-bold text-[#050507]">
            ST
          </span>
          <span className="hidden sm:inline">SATHWIK</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-zinc-300 transition-colors hover:bg-white/10 hover:text-[#C8FF00]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          data-cursor="HIRE"
          className="group flex items-center gap-1.5 rounded-full bg-[#C8FF00] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#050507] transition-transform hover:scale-105"
        >
          <span>Let&apos;s Talk</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </nav>
    </motion.header>
  );
};
