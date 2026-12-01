import { useState } from 'react';
import { About } from './components/About';
import { AdminPage } from './components/AdminPage';
import { ConsultationPage } from './components/ConsultationPage';
import { Contact, EnquiryProjectType } from './components/Contact';
import { DeveloperPage } from './components/DeveloperPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ServicesPage } from './components/ServicesPage';
import { ServicesRates } from './components/ServicesRates';
import { ProjectCategory } from './data/projects';

type ActivePage = 'home' | 'services' | 'consultation' | 'admin' | 'developer';

export function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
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

  const navigateTo = (page: ActivePage) => {
    setActivePage(page);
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
        onBack={() => navigateTo('home')}
        onEnquireService={handleEnquireService}
      />
    );
  }

  if (activePage === 'consultation') {
    return <ConsultationPage onBack={() => navigateTo('home')} />;
  }

  if (activePage === 'admin') {
    return <AdminPage onBack={() => navigateTo('home')} />;
  }

  if (activePage === 'developer') {
    return <DeveloperPage onBack={() => navigateTo('home')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#22201E]">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects onEnquireProject={handleEnquireProject} />
        <ServicesRates
          onOpenServicesPage={() => navigateTo('services')}
          onOpenConsultationPage={() => navigateTo('consultation')}
        />
        <Contact
          prefillProjectType={enquiryPrefill.projectType}
          prefillMessage={enquiryPrefill.message}
        />
      </main>
      <Footer
        onOpenAdminPage={() => navigateTo('admin')}
        onOpenDeveloperPage={() => navigateTo('developer')}
      />
    </div>
  );
}

export default App;
