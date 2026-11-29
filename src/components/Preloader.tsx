import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        const step = prev < 60 ? 7 : prev < 90 ? 5 : 4;
        return Math.min(prev + step, 100);
      });
    }, 28);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const t1 = window.setTimeout(() => setClosing(true), 220);
      const t2 = window.setTimeout(() => onComplete(), 950);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!closing ? (
        <motion.div
          key="preloader-curtain"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0908] px-6 py-8 sm:px-12 sm:py-10"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-widest text-[#ABA398]">
            <span>SATHWIK TUMMA</span>
            <button
              type="button"
              onClick={() => {
                setClosing(true);
                window.setTimeout(onComplete, 450);
              }}
              className="rounded-full border border-[#F4EFE6]/15 px-3 py-1 text-[11px] text-[#F4EFE6] transition-colors hover:border-[#E86F2C] hover:text-[#E86F2C]"
            >
              Skip
            </button>
          </div>

          <div className="my-auto overflow-hidden">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-2"
            >
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E86F2C]">
                Portfolio Edition · 2026
              </span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#F4EFE6] sm:text-6xl">
                Engineering <span className="font-serif italic font-normal text-[#E86F2C]">with</span> depth.
              </h2>
            </motion.div>
          </div>

          <div className="space-y-3">
            <div className="h-[1px] w-full overflow-hidden bg-[#F4EFE6]/10">
              <motion.div
                className="h-full bg-[#E86F2C]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-xs tabular-nums text-[#ABA398]">
              <span>Vijayawada · Vishmuka · Open Source</span>
              <span className="text-lg font-medium text-[#F4EFE6]">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
