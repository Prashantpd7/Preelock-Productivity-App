import React, { useState } from 'react';
import { Download, Menu, X, Shield } from 'lucide-react';
import { Page } from '../types';
import { GithubIcon } from './Icons';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onNavigateSection?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: Page, sectionId?: string) => {
    setMobileMenuOpen(false);
    if (currentPage !== page) {
      setCurrentPage(page);
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (sectionId) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#2b302c]/70 bg-[#101211]/85 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex cursor-pointer items-center gap-3 transition-opacity hover:opacity-90"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#191c1a] border border-[#2b302c] shadow-[0_0_15px_rgba(195,237,155,0.15)] overflow-hidden">
            <img 
              src="/assets/preelock-logo.png" 
              alt="Preelock Logo" 
              className="h-7 w-7 object-contain drop-shadow-sm"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <Shield className="h-5 w-5 text-[#c3ed9b] hidden" id="fallback-icon" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#e8ece8]">Preelock</span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <button
            onClick={() => handleNavClick('home', 'features')}
            className={`px-3 py-1.5 text-sm font-medium transition rounded-md ${
              currentPage === 'home'
                ? 'text-[#e8ece8] hover:text-[#c3ed9b] hover:bg-[#191c1a]'
                : 'text-[#9ba69e] hover:text-[#e8ece8] hover:bg-[#191c1a]'
            }`}
          >
            Features
          </button>

          <button
            onClick={() => handleNavClick('home', 'demo-preview')}
            className="px-3 py-1.5 text-sm font-medium text-[#9ba69e] hover:text-[#e8ece8] hover:bg-[#191c1a] transition rounded-md"
          >
            App Demo
          </button>

          <button
            onClick={() => handleNavClick('home', 'why-local')}
            className="px-3 py-1.5 text-sm font-medium text-[#9ba69e] hover:text-[#e8ece8] hover:bg-[#191c1a] transition rounded-md"
          >
            Why Local-First
          </button>

          <button
            onClick={() => handleNavClick('home', 'faq')}
            className="px-3 py-1.5 text-sm font-medium text-[#9ba69e] hover:text-[#e8ece8] hover:bg-[#191c1a] transition rounded-md"
          >
            FAQ
          </button>

          <button
            onClick={() => handleNavClick('download')}
            className={`px-3 py-1.5 text-sm font-medium transition rounded-md ${
              currentPage === 'download'
                ? 'text-[#c3ed9b] bg-[#191c1a] border border-[#2b302c]'
                : 'text-[#9ba69e] hover:text-[#e8ece8] hover:bg-[#191c1a]'
            }`}
          >
            Downloads
          </button>

          <button
            onClick={() => handleNavClick('contact')}
            className={`px-3 py-1.5 text-sm font-medium transition rounded-md ${
              currentPage === 'contact'
                ? 'text-[#c3ed9b] bg-[#191c1a] border border-[#2b302c]'
                : 'text-[#9ba69e] hover:text-[#e8ece8] hover:bg-[#191c1a]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Download CTA Button */}
          <button
            onClick={() => handleNavClick('download')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#c3ed9b] px-4 py-2 text-xs font-bold text-[#172213] hover:brightness-105 active:translate-y-px transition shadow-[0_0_20px_rgba(195,237,155,0.2)]"
          >
            <Download className="h-4 w-4" />
            <span>Download</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => handleNavClick('download')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#c3ed9b] px-3 py-1.5 text-xs font-bold text-[#172213]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-[#2b302c] bg-[#191c1a] p-2 text-[#9ba69e] hover:text-[#e8ece8]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#2b302c] bg-[#141715] px-4 py-4 space-y-2 shadow-2xl animate-in slide-in-from-top duration-150">
          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
              currentPage === 'home' ? 'bg-[#191c1a] text-[#c3ed9b]' : 'text-[#9ba69e]'
            }`}
          >
            Home Overview
          </button>
          <button
            onClick={() => handleNavClick('home', 'features')}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#9ba69e] hover:bg-[#191c1a] hover:text-[#e8ece8]"
          >
            Features & Capabilities
          </button>
          <button
            onClick={() => handleNavClick('home', 'demo-preview')}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#9ba69e] hover:bg-[#191c1a] hover:text-[#e8ece8]"
          >
            Interactive Demo
          </button>
          <button
            onClick={() => handleNavClick('download')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
              currentPage === 'download' ? 'bg-[#191c1a] text-[#c3ed9b]' : 'text-[#9ba69e]'
            }`}
          >
            Download Center (Mac, Windows, Extension, Store)
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
              currentPage === 'contact' ? 'bg-[#191c1a] text-[#c3ed9b]' : 'text-[#9ba69e]'
            }`}
          >
            Contact
          </button>
          <div className="pt-2 border-t border-[#2b302c] flex gap-2">
            <a
              href="https://github.com/Prashantpd7/Preelock"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#2b302c] bg-[#191c1a] py-2 text-xs font-semibold text-[#e8ece8]"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub Repository
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
