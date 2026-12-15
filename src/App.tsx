import { useState } from 'react';
import { ArchiveAndAboutSection } from './components/ArchiveAndAboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { ServicesAndPresentationsSection } from './components/ServicesAndPresentationsSection';
import { SocialMediaSection } from './components/SocialMediaSection';
import { VideoEditingSection } from './components/VideoEditingSection';
import { mergeUniqueSelections, toggleSelection } from './utils/portfolioLogic';

export default function App() {
  const [selectedBriefServices, setSelectedBriefServices] = useState<string[]>([
    'Instagram Handling',
    'Reels & Shorts Video Editing',
  ]);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddServicesAndScroll = (services: string[]) => {
    setSelectedBriefServices((prev) => mergeUniqueSelections(prev, services));
    scrollToContact();
  };

  const handleToggleBriefService = (service: string) => {
    setSelectedBriefServices((prev) => toggleSelection(prev, service));
  };

  return (
    <div className="min-h-screen bg-[#0A0705] text-[#F2E8DA]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#D9965C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#120A05]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <SocialMediaSection
          selectedServices={selectedBriefServices}
          onAddServiceToBrief={(service) => handleAddServicesAndScroll([service])}
        />
        <VideoEditingSection
          onSelectEditStyle={(service) => handleAddServicesAndScroll([service])}
        />
        <SelectedWorkSection />
        <ServicesAndPresentationsSection onSelectServices={handleAddServicesAndScroll} />
        <ArchiveAndAboutSection />
        <ContactSection
          selectedServices={selectedBriefServices}
          onToggleService={handleToggleBriefService}
        />
      </main>
    </div>
  );
}
