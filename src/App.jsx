import { useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import HeroSection from './components/sections/HeroSection';
import SummarySection from './components/sections/SummarySection';
import ExperienceSection from './components/sections/ExperienceSection';
import SkillsSection from './components/sections/SkillsSection';
import ProjectsSection from './components/sections/ProjectsSection';
import EducationSection from './components/sections/EducationSection';
import CertificationsSection from './components/sections/CertificationsSection';
import HobbiesSection from './components/sections/HobbiesSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

const SECTION_IDS = [
  'hero',
  'summary',
  'experience',
  'skills',
  'projects',
  'education',
  'certifications',
  'hobbies',
  'contact',
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark';
  });
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);

      const offset = scrollTop + 140;
      for (let i = SECTION_IDS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= offset) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? '' : current));
    }, 2600);
  };

  return (
    <div className="app-shell">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenResume={() => setResumeOpen(true)}
        scrollProgress={scrollProgress}
      />

      <main>
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onNotify={showToast}
        />
        <SummarySection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />
        <HobbiesSection />
        <ContactSection onNotify={showToast} />
      </main>

      <Footer />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}

      <Analytics />
    </div>
  );
}
