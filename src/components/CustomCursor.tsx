import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 26, stiffness: 320, mass: 0.5 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only enable on fine-pointer desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      if (target) {
        setCursorText(target.getAttribute('data-cursor'));
      } else {
        setCursorText(null);
      }
    };

    const hideCursor = () => setIsVisible(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseleave', hideCursor);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseleave', hideCursor);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <motion.div
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:flex items-center justify-center"
    >
      <motion.div
        animate={{
          width: cursorText ? 'auto' : 16,
          height: cursorText ? 32 : 16,
          paddingLeft: cursorText ? 14 : 0,
          paddingRight: cursorText ? 14 : 0,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className={`flex items-center justify-center rounded-full font-mono text-[11px] font-semibold tracking-wider uppercase transition-colors ${
          cursorText
            ? 'bg-[#C8FF00] text-[#050507] shadow-[0_0_24px_rgba(200,255,0,0.45)]'
            : 'border border-[#C8FF00]/70 bg-[#C8FF00]/15 backdrop-blur-sm'
        }`}
      >
        {cursorText}
      </motion.div>
    </motion.div>
  );
};
