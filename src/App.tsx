import { useState } from 'react';
import { About } from './components/About';
import { Contact, EnquiryProjectType } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ServicesRates } from './components/ServicesRates';
import { ProjectCategory } from './data/projects';

export function App() {
  const [enquiryPrefill, setEnquiryPrefill] = useState<{
    projectType?: EnquiryProjectType;
    message?: string;
  }>({});

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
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
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#22201E]">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects onEnquireProject={handleEnquireProject} />
        <ServicesRates onEnquireService={handleEnquireService} />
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
