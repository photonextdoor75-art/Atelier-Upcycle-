import React, { useState, useCallback } from 'react';
import { GsiaHeader } from './GsiaHeader';
import { GsiaHero } from './GsiaHero';
import { GsiaModelSection } from './GsiaModelSection';
import { GsiaArchitectureSection } from './GsiaArchitectureSection';
import { GsiaSectorsSection, SectorOption } from './GsiaSectorsSection';
import { GsiaContactSection } from './GsiaContactSection';
import { GsiaFooter } from './GsiaFooter';
import { MobileStickyBar } from './MobileStickyBar';
import { ScrollProgressBar } from './MotionPrimitives';

interface GsiaPublicPageProps {
  onOpenTestPage: () => void;
}

export const GsiaPublicPage: React.FC<GsiaPublicPageProps> = ({ onOpenTestPage }) => {
  const [selectedSector, setSelectedSector] = useState<SectorOption | undefined>(undefined);
  const [selectedContext, setSelectedContext] = useState<string | undefined>(undefined);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectPoleForContact = useCallback(
    (poleTitle: string) => {
      setSelectedContext(poleTitle);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleSelectSectorForContact = useCallback(
    (sector: SectorOption) => {
      setSelectedSector(sector);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#06080F] text-[#F8FAFC] font-sans">
      <ScrollProgressBar />
      <GsiaHeader onNavigateSection={scrollToSection} onOpenTestPage={onOpenTestPage} />
      <main>
        <GsiaHero onNavigateSection={scrollToSection} />
        <GsiaModelSection />
        <GsiaArchitectureSection onSelectPoleForContact={handleSelectPoleForContact} />
        <GsiaSectorsSection onSelectSectorForContact={handleSelectSectorForContact} />
        <GsiaContactSection
          preselectedSector={selectedSector}
          preselectedContext={selectedContext}
        />
      </main>
      <GsiaFooter />
      <MobileStickyBar onDiagnostic={() => scrollToSection('contact')} />
    </div>
  );
};
