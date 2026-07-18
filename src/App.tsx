/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIBackground from './components/AIBackground';
import LeadPopups from './components/LeadPopups';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import CaseStudies from './pages/CaseStudies';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';

import { PageId } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Lead modal trigger states
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  // Sync state with url hash on load/change
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (
        [
          'home',
          'about',
          'services',
          'portfolio',
          'case-studies',
          'pricing',
          'blog',
          'contact',
          'privacy',
          'terms',
        ].includes(hash)
      ) {
        setCurrentPage(hash);
      } else {
        setCurrentPage('home');
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // run initial check

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleNavigate = (page: PageId) => {
    window.location.hash = page === 'home' ? '' : page;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Render active route
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            onNavigate={handleNavigate}
            onOpenAudit={() => setIsAuditOpen(true)}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            isDarkMode={isDarkMode}
          />
        );
      case 'about':
        return <About onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'services':
        return (
          <Services
            onNavigate={handleNavigate}
            onOpenAudit={() => setIsAuditOpen(true)}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            isDarkMode={isDarkMode}
          />
        );
      case 'portfolio':
        return (
          <Portfolio
            onNavigate={handleNavigate}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            isDarkMode={isDarkMode}
          />
        );
      case 'case-studies':
        return (
          <CaseStudies
            onNavigate={handleNavigate}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            isDarkMode={isDarkMode}
          />
        );
      case 'pricing':
        return (
          <Pricing
            onNavigate={handleNavigate}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            isDarkMode={isDarkMode}
          />
        );
      case 'blog':
        return <Blog onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'contact':
        return <Contact onNavigate={handleNavigate} isDarkMode={isDarkMode} />;
      case 'privacy':
        return <PrivacyPolicy />;
      case 'terms':
        return <TermsConditions />;
      default:
        return (
          <Home
            onNavigate={handleNavigate}
            onOpenAudit={() => setIsAuditOpen(true)}
            onOpenConsultation={() => setIsConsultationOpen(true)}
            isDarkMode={isDarkMode}
          />
        );
    }
  };

  return (
    <div className={`min-h-screen relative overflow-x-hidden font-sans transition-colors duration-300 ${isDarkMode ? 'dark bg-[#0F172A] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Background AI Glow */}
      {isDarkMode && (
        <>
          <div className="absolute top-[-5%] right-[-5%] w-[500px] h-[500px] bg-[#7C3AED] opacity-20 blur-[120px] rounded-full pointer-events-none z-0" />
          <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-[#06B6D4] opacity-10 blur-[100px] rounded-full pointer-events-none z-0" />
        </>
      )}
      {!isDarkMode && (
        <>
          <div className="absolute top-[-5%] right-[-5%] w-[500px] h-[500px] bg-[#7C3AED]/10 opacity-60 blur-[120px] rounded-full pointer-events-none z-0" />
          <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-[#06B6D4]/10 opacity-50 blur-[100px] rounded-full pointer-events-none z-0" />
        </>
      )}

      {/* Background Particle Network */}
      <AIBackground isDarkMode={isDarkMode} />

      {/* Global Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        onOpenConsultation={() => setIsConsultationOpen(true)}
      />

      {/* Main Container Wrapper */}
      <main className="relative z-10 w-full min-h-[70vh]">
        {renderPage()}
      </main>

      {/* Lead Magnets & AI Audit Modal Gateways */}
      <LeadPopups
        isAuditOpen={isAuditOpen}
        onCloseAudit={() => setIsAuditOpen(false)}
        isConsultationOpen={isConsultationOpen}
        onCloseConsultation={() => setIsConsultationOpen(false)}
        isDarkMode={isDarkMode}
      />

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} isDarkMode={isDarkMode} />
    </div>
  );
}
