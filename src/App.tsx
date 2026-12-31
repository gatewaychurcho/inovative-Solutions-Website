import React, { useState, useEffect, useCallback } from 'react';
import { PageType } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PackagesPage } from './pages/PackagesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { QuotePage } from './pages/QuotePage';
import { ContactPage } from './pages/ContactPage';

export const PAGE_PATHS: Record<PageType, string> = {
  home: '/',
  about: '/about',
  services: '/services',
  portfolio: '/clients',
  packages: '/packages',
  quote: '/quote',
  contact: '/contact'
};

const PAGE_TITLES: Record<PageType, string> = {
  home: 'Innovative Solutions - Web Marketing Company',
  about: 'About Us | Innovative Solutions',
  services: 'Services | Innovative Solutions',
  portfolio: 'Clients & Portfolio | Innovative Solutions',
  packages: 'Packages & Pricing | Innovative Solutions',
  quote: 'Get a Quotation | Innovative Solutions',
  contact: 'Contact Us | Innovative Solutions'
};

function parseRouteFromLocation(): { page: PageType; serviceId?: string } {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

  // Legacy hash support (e.g. /#services)
  if (pathname === '/' && window.location.hash) {
    const hash = window.location.hash.replace('#', '') as PageType;
    if (hash in PAGE_PATHS) {
      return { page: hash };
    }
  }

  if (pathname === '/' || pathname === '/home') return { page: 'home' };
  if (pathname === '/about') return { page: 'about' };
  if (pathname === '/services') return { page: 'services' };
  if (pathname.startsWith('/services/')) {
    return { page: 'services', serviceId: decodeURIComponent(pathname.replace('/services/', '')) };
  }
  if (pathname === '/clients' || pathname === '/portfolio') return { page: 'portfolio' };
  if (pathname === '/packages') return { page: 'packages' };
  if (pathname === '/quote' || pathname === '/hire-us') return { page: 'quote' };
  if (pathname === '/contact') return { page: 'contact' };

  return { page: 'home' };
}

export default function App() {
  const initialRoute = parseRouteFromLocation();
  const [currentPage, setCurrentPage] = useState<PageType>(initialRoute.page);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(
    initialRoute.serviceId
  );

  // Keep document title in sync per page
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const next = parseRouteFromLocation();
      setCurrentPage(next.page);
      setSelectedServiceId(next.serviceId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((page: PageType, serviceId?: string) => {
    setCurrentPage(page);
    setSelectedServiceId(serviceId);

    const targetPath =
      page === 'services' && serviceId
        ? `/services/${encodeURIComponent(serviceId)}`
        : PAGE_PATHS[page];

    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page, serviceId }, '', targetPath);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-black text-neutral-100 selection:bg-[#FF8A2B] selection:text-black font-sans antialiased">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1 w-full">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'services' && (
          <ServicesPage initialServiceId={selectedServiceId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'packages' && <PackagesPage onNavigate={handleNavigate} />}
        {currentPage === 'portfolio' && <PortfolioPage onNavigate={handleNavigate} />}
        {currentPage === 'quote' && (
          <QuotePage initialServiceId={selectedServiceId} onNavigate={handleNavigate} />
        )}
        {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
      </main>

      <WhatsAppButton />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
