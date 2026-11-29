import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from 'framer-motion';

const TRACK_ITEMS = [
  'PortaD Open Source @ Vishmuka',
  'AI Agents & Automations',
  'WhatsApp & Telegram Chatbots',
  'Published Research · AGENTI',
  'Full-Stack · React & FastAPI',
  'Three.js · Framer Motion',
];

export const VelocityMarquee: React.FC = () => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });
  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * -3.5 * (delta / 1000);
    const v = velocityFactor.get();
    if (v < 0) directionFactor.current = -1;
    else if (v > 0) directionFactor.current = 1;

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(v), 3);
    let next = baseX.get() + moveBy;
    if (next <= -50) next = 0;
    if (next > 0) next = -50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="relative z-10 overflow-hidden border-y border-[#F4EFE6]/10 bg-[#13110F]/75 py-4 backdrop-blur-md">
      <motion.div className="flex w-max items-center gap-8 whitespace-nowrap" style={{ x }}>
        {[...TRACK_ITEMS, ...TRACK_ITEMS, ...TRACK_ITEMS, ...TRACK_ITEMS].map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-8">
            <span className="font-display text-sm font-semibold tracking-wide text-[#F4EFE6]/85 sm:text-base">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#E86F2C]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
