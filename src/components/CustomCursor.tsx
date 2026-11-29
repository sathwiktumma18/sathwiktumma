import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.45 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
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
          width: cursorText ? 'auto' : 14,
          height: cursorText ? 30 : 14,
          paddingLeft: cursorText ? 14 : 0,
          paddingRight: cursorText ? 14 : 0,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className={`flex items-center justify-center rounded-full font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors ${
          cursorText
            ? 'bg-[#E86F2C] text-[#0A0908] shadow-[0_10px_28px_rgba(232,111,44,0.38)]'
            : 'border border-[#E86F2C]/80 bg-[#E86F2C]/15 backdrop-blur-sm'
        }`}
      >
        {cursorText}
      </motion.div>
    </motion.div>
  );
};
