import React from 'react';
import { Scene3D } from './components/Scene3D';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutAndSkills } from './components/AboutAndSkills';
import { JourneyAndCredentials } from './components/JourneyAndCredentials';
import { ContactSection } from './components/ContactSection';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#050507] text-[#F5F5F7]">
      <div className="noise-overlay pointer-events-none fixed inset-0 z-[1]" />
      <Scene3D />
      <CustomCursor />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <AboutAndSkills />
        <JourneyAndCredentials />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
