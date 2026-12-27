import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROJECTS } from './data/portfolio';
import { CurtainReveal } from './components/CurtainReveal';
import { Navbar } from './components/Navbar';
import { AtelierHero } from './components/AtelierHero';
import { SixAreas } from './components/SixAreas';
import { TryTheBuild } from './components/TryTheBuild';
import { PickASkill } from './components/PickASkill';
import { SkillRail } from './components/SkillRail';
import { JourneySection } from './components/JourneySection';
import { AtelierContact } from './components/AtelierContact';
import { Footer } from './components/Footer';
import { TourModals, type ModalPayload } from './components/TourModals';

export function App() {
  const [curtainOpen, setCurtainOpen] = useState(true);
  const [modal, setModal] = useState<ModalPayload>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#141110]">
        <CurtainReveal open={curtainOpen} onComplete={() => setCurtainOpen(false)} />
        <Navbar onReplayCurtain={() => setCurtainOpen(true)} />
        <main>
          <AtelierHero
            onOpenCampusConnect={() => setModal({ kind: 'project', item: PROJECTS[0] })}
          />
          <SixAreas />
          <TryTheBuild />
          <PickASkill onSelectSkill={(item) => setModal({ kind: 'skill', item })} />
          <SkillRail
            onSelectSkill={(item) => setModal({ kind: 'skill', item })}
            onSelectProject={(item) => setModal({ kind: 'project', item })}
            onSelectJourney={(item) => setModal({ kind: 'journey', item })}
          />
          <JourneySection onSelectJourney={(item) => setModal({ kind: 'journey', item })} />
          <AtelierContact onOpenMessage={() => setModal({ kind: 'message' })} />
        </main>
        <Footer />
        <TourModals modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
