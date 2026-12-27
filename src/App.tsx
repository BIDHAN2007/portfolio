import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HouseTour } from './components/HouseTour';
import { Footer } from './components/Footer';
import { TourModals, type ModalPayload } from './components/TourModals';

export function App() {
  const [modal, setModal] = useState<ModalPayload>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F4] text-[#0F172A]">
        <Navbar />
        <main>
          <HouseTour onOpenModal={setModal} />
        </main>
        <Footer />
        <TourModals modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}

export default App;
