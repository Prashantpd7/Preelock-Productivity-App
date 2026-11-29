import { useState, useEffect } from 'react';
import { Page } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DownloadPage } from './pages/DownloadPage';
import { InstallGuidePage } from './pages/InstallGuidePage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPlatform, setSelectedPlatform] = useState<string | undefined>();
  // True while the user is scrolled to the home page's
  // "See Preelock in Action" section — drives the Navbar's "About" glow.
  const [aboutSectionInView, setAboutSectionInView] = useState(false);

  // Sync with browser hash or path for shareable URLs (#download, #install-guide, #contact, #home)
  useEffect(() => {
    const resolveRoute = () => {
      const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
      const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      const target = hash || path;

      if (target === 'download' || target === 'downloads') {
        setCurrentPage('download');
      } else if (
        target === 'install-guide' ||
        target === 'installation-guide' ||
        target === 'guide'
      ) {
        setCurrentPage('install-guide');
      } else if (target === 'contact') {
        setCurrentPage('contact');
      } else {
        setCurrentPage('home');
      }
    };

    resolveRoute();
    window.addEventListener('hashchange', resolveRoute);
    window.addEventListener('popstate', resolveRoute);
    return () => {
      window.removeEventListener('hashchange', resolveRoute);
      window.removeEventListener('popstate', resolveRoute);
    };
  }, []);

  // Reset About highlight whenever the user leaves the Home page (so a stale
  // "true" value doesn't survive going to Downloads/Contact and immediately
  // glow the wrong nav item).
  useEffect(() => {
    if (currentPage !== 'home') {
      setAboutSectionInView(false);
    }
  }, [currentPage]);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectDownloadPlatform = (platformId: string) => {
    setSelectedPlatform(platformId);
    navigateTo('download');
  };

  return (
    <div className="min-h-screen flex flex-col text-[#e8ece8] selection:bg-[#c3ed9b]/30 selection:text-[#c3ed9b]">
      {/* The site's ambient top glow comes from the body radial gradient in
          index.css. The App root is intentionally NOT given a solid bg — a
          solid background here would paint over the body gradient and the
          glow would not be visible. */}
      {/* Sticky Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={navigateTo}
        aboutSectionInView={aboutSectionInView}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            setCurrentPage={navigateTo}
            onSelectDownloadPlatform={handleSelectDownloadPlatform}
            onAboutSectionInView={setAboutSectionInView}
          />
        )}

        {currentPage === 'download' && (
          <DownloadPage
            initialPlatform={selectedPlatform}
            setCurrentPage={navigateTo}
          />
        )}

        {currentPage === 'install-guide' && (
          <InstallGuidePage
            setCurrentPage={navigateTo}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            setCurrentPage={navigateTo}
          />
        )}
      </main>

      <Footer setCurrentPage={navigateTo} />
    </div>
  );
}

export default App;
