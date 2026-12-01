import { useState } from 'react';
import { About } from './components/About';
import { Contact, EnquiryProjectType } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ServicesPage } from './components/ServicesPage';
import { ServicesRates } from './components/ServicesRates';
import { ProjectCategory } from './data/projects';

export function App() {
  const [activePage, setActivePage] = useState<'home' | 'services'>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null
  );
  const [enquiryPrefill, setEnquiryPrefill] = useState<{
    projectType?: EnquiryProjectType;
    message?: string;
  }>({});

  const scrollToContact = () => {
    window.setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleOpenServicesPage = (serviceId?: string) => {
    setSelectedServiceId(serviceId ?? null);
    setActivePage('services');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setActivePage('home');
    setSelectedServiceId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnquireProject = (
    projectTitle: string,
    category: ProjectCategory
  ) => {
    setEnquiryPrefill({
      projectType: category,
      message: `Hello, I am interested in a ${category.toLowerCase()} interior similar to "${projectTitle}".`,
    });
    scrollToContact();
  };

  const handleEnquireService = (serviceName: string) => {
    setEnquiryPrefill({
      message: `Hello, I would like to enquire about ${serviceName}.`,
    });
    setActivePage('home');
    scrollToContact();
  };

  if (activePage === 'services') {
    return (
      <ServicesPage
        selectedServiceId={selectedServiceId}
        onBack={handleBackToHome}
        onEnquireService={handleEnquireService}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#22201E]">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects onEnquireProject={handleEnquireProject} />
        <ServicesRates
          onOpenServicesPage={handleOpenServicesPage}
          onEnquireService={handleEnquireService}
        />
        <Contact
          prefillProjectType={enquiryPrefill.projectType}
          prefillMessage={enquiryPrefill.message}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
