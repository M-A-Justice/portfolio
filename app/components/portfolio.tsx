'use client';
import { useEffect, useState } from 'react';
import type { Project } from '../content';
import SiteHeader from './site-header';
import HeroSection from './hero-section';
import WorkSection from './work-section';
import AboutSection from './about-section';
import ExperienceSection from './experience-section';
import ContactSection from './contact-section';
import PageNavigation from './page-navigation';
import SiteFooter from './site-footer';
import ProjectDialog from './project-dialog';
export default function Portfolio() {
  const [activePage, setActivePage] = useState('home');
  const [selected, setSelected] = useState<Project | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActivePage(entry.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    );
    document.querySelectorAll('.page-panel').forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader activePage={activePage} />
      <main id="main-content" tabIndex={-1}>
        <HeroSection isActive={activePage === 'home'} />
        <WorkSection isActive={activePage === 'work'} onSelect={setSelected} />
        <AboutSection isActive={activePage === 'about'} />
        <ExperienceSection isActive={activePage === 'experience'} />
        <ContactSection isActive={activePage === 'contact'} />
      </main>
      <PageNavigation activePage={activePage} />
      <SiteFooter />
      <ProjectDialog selected={selected} onClose={() => setSelected(null)} />
    </>
  );
}
