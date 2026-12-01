import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Scene3D } from './components/Scene3D';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VelocityMarquee } from './components/VelocityMarquee';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutAndSkills } from './components/AboutAndSkills';
import { JourneyAndCredentials } from './components/JourneyAndCredentials';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeControls';

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0A0908] text-[#F4EFE6]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: 'left' }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-[#E86F2C]"
      />

      <Scene3D />
      <CustomCursor />
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="relative z-10">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <VelocityMarquee />
        <ProjectsSection />
        <AboutAndSkills />
        <JourneyAndCredentials />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
