import React, { useState, useCallback } from 'react';
import { GsiaHeader } from './GsiaHeader';
import { GsiaHero } from './GsiaHero';
import { GsiaModelAndPolesSection, NeedOption } from './GsiaModelAndPolesSection';
import { GsiaSectorsSection, OrganizationType } from './GsiaSectorsSection';
import { GsiaProcurementSection } from './GsiaProcurementSection';
import { GsiaMethodAndFormSection } from './GsiaMethodAndFormSection';
import { GsiaFooter } from './GsiaFooter';
import { MobileStickyBar } from './MobileStickyBar';

export const GsiaPublicPage: React.FC = () => {
  const [preselectedOrg, setPreselectedOrg] = useState<OrganizationType | undefined>(undefined);
  const [preselectedNeed, setPreselectedNeed] = useState<NeedOption | undefined>(undefined);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectNeedAndScroll = useCallback(
    (need: NeedOption) => {
      setPreselectedNeed(need);
      scrollToSection('diagnostic');
    },
    [scrollToSection]
  );

  const handleSelectOrgAndScroll = useCallback(
    (org: OrganizationType) => {
      setPreselectedOrg(org);
      scrollToSection('diagnostic');
    },
    [scrollToSection]
  );

  const handlePrepareQuote = useCallback(() => {
    setPreselectedOrg('Établissement public / OPCO / Santé / Éducation');
    setPreselectedNeed('IA Souveraine & Workflows Métiers');
    scrollToSection('diagnostic');
  }, [scrollToSection]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#060913] text-[#060913] font-sans">
      <GsiaHeader onNavigateSection={scrollToSection} />
      <main>
        <GsiaHero onNavigateSection={scrollToSection} />
        <GsiaModelAndPolesSection onSelectNeedAndScroll={handleSelectNeedAndScroll} />
        <GsiaSectorsSection onSelectOrgAndScroll={handleSelectOrgAndScroll} />
        <GsiaProcurementSection onPrepareQuote={handlePrepareQuote} />
        <GsiaMethodAndFormSection
          preselectedOrg={preselectedOrg}
          preselectedNeed={preselectedNeed}
        />
      </main>
      <GsiaFooter onNavigateSection={scrollToSection} />
      <MobileStickyBar onLaunchProject={() => scrollToSection('diagnostic')} />
    </div>
  );
};
