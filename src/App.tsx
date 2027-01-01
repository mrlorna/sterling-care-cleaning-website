import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CLEANING_SERVICES, type PageRoute } from './data/services';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';

const VALID_PAGES: PageRoute[] = [
  'home',
  'about',
  'gallery',
  'services',
  'contact',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    getInitialRoute()
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    CLEANING_SERVICES[0].id
  );

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialRoute();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    navigateTo('contact');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutPage onNavigate={navigateTo} />;
      case 'gallery':
        return <GalleryPage onNavigate={navigateTo} />;
      case 'services':
        return <ServicesPage onSelectService={handleSelectServiceForBooking} />;
      case 'contact':
        return (
          <ContactPage
            selectedServiceId={selectedServiceId}
            onServiceChange={setSelectedServiceId}
          />
        );
      case 'home':
      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onSelectService={handleSelectServiceForBooking}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F7] text-[#1A1D21]">
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main className="flex-1">{renderPage()}</main>

      <Footer
        currentPage={currentPage}
        onNavigate={navigateTo}
        onSelectService={handleSelectServiceForBooking}
      />
    </div>
  );
}
