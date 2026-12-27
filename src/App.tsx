import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { RoomId } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { InteractiveHouse } from './components/InteractiveHouse';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { RoomModal } from './components/RoomModal';

export function App() {
  const [activeRoom, setActiveRoom] = useState<RoomId | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFBFD] text-[#0F172A]">
        <Navbar />
        <main>
          <Hero onOpenRoom={setActiveRoom} />
          <div className="section-divider" aria-hidden="true" />
          <About />
          <div className="section-divider" aria-hidden="true" />
          <InteractiveHouse onOpenRoom={setActiveRoom} />
          <div className="section-divider" aria-hidden="true" />
          <Projects onOpenRoom={setActiveRoom} />
          <div className="section-divider" aria-hidden="true" />
          <Skills />
          <div className="section-divider" aria-hidden="true" />
          <Experience onOpenRoom={setActiveRoom} />
          <div className="section-divider" aria-hidden="true" />
          <Contact />
        </main>
        <Footer />
        <RoomModal
          roomId={activeRoom}
          onClose={() => setActiveRoom(null)}
          onSelectRoom={setActiveRoom}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
