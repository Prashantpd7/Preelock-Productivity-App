import React from 'react';
import { Page } from '../types';
import { ExternalLink, Mail, Linkedin, Download } from 'lucide-react';
import { GithubIcon } from './Icons';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  const navigateTo = (page: Page, sectionId?: string) => {
    setCurrentPage(page);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <footer className="border-t border-[#2b302c] bg-[#141715] text-[#9ba69e] pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2b302c]">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#191c1a] border border-[#2b302c] overflow-hidden">
                <img 
                  src="/assets/preelock-logo.png" 
                  alt="Preelock Logo" 
                  className="h-6 w-6 object-contain"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#e8ece8]">Preelock</span>
            </div>

            <p className="text-sm text-[#9ba69e] max-w-sm leading-relaxed">
              The local-first focus, productivity, and screen time desktop application for macOS and Windows.
              Engineered with strict app and website blocking, local SQLite storage, and zero telemetry.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-2 text-xs">
              <a
                href="https://github.com/Prashantpd7/Preelock"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#9ba69e] hover:text-[#c3ed9b] transition"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>

              <a
                href="mailto:prashantdwivedi2112@gmail.com"
                className="inline-flex items-center gap-2 text-[#9ba69e] hover:text-[#c3ed9b] transition"
              >
                <Mail className="h-4 w-4" />
                Email Prashant
              </a>

              <a
                href="https://www.linkedin.com/in/prashantpd7/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#9ba69e] hover:text-[#c3ed9b] transition"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>

              <button
                onClick={() => navigateTo('download')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#c3ed9b]/30 bg-[#c3ed9b]/10 px-3 py-1.5 text-xs font-semibold text-[#c3ed9b] hover:bg-[#c3ed9b]/20 transition"
              >
                <Download className="h-3.5 w-3.5" />
                Get Preelock
              </button>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e8ece8]">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigateTo('home')}
                  className="hover:text-[#c3ed9b] transition"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('home', 'features')}
                  className="hover:text-[#c3ed9b] transition"
                >
                  Features Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('home', 'demo-preview')}
                  className="hover:text-[#c3ed9b] transition"
                >
                  App Walkthrough
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('home', 'why-local')}
                  className="hover:text-[#c3ed9b] transition"
                >
                  Why Local-First
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('home', 'faq')}
                  className="hover:text-[#c3ed9b] transition"
                >
                  Frequently Asked Questions
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Downloads */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e8ece8]">Platforms</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigateTo('download')}
                  className="hover:text-[#c3ed9b] transition flex items-center gap-1.5"
                >
                  <span>macOS (Apple Silicon M-Series)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('download')}
                  className="hover:text-[#c3ed9b] transition"
                >
                  macOS (Intel x86_64)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('download')}
                  className="hover:text-[#c3ed9b] transition"
                >
                  Windows 10 / 11 (.exe)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('download')}
                  className="hover:text-[#c3ed9b] transition"
                >
                  Chrome Web Store Extension
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('download')}
                  className="hover:text-[#c3ed9b] transition"
                >
                  Microsoft Store App (MSIX)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Open Source & Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e8ece8]">Community</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-[#c3ed9b] transition flex items-center gap-1"
                >
                  <Mail className="h-3.5 w-3.5 text-[#c3ed9b]" />
                  <span>Contact</span>
                </button>
              </li>
              <li>
                <a
                  href="https://github.com/Prashantpd7/Preelock"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c3ed9b] transition inline-flex items-center gap-1"
                >
                  <span>Source Code</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Prashantpd7/Preelock/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c3ed9b] transition inline-flex items-center gap-1"
                >
                  <span>Report Bug / Issue</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Prashantpd7/Preelock/blob/main/CHANGELOG.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c3ed9b] transition inline-flex items-center gap-1"
                >
                  <span>Changelog</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Prashantpd7/Preelock/blob/main/SECURITY.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c3ed9b] transition inline-flex items-center gap-1"
                >
                  <span>Security & Privacy</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal & Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9ba69e]/80">
          <p>© {new Date().getFullYear()} Preelock. Local-First Focus & Screen Time. Open-Source Software.</p>
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-[#c3ed9b]"></span>
            <span>Zero Cloud Telemetry • Stored in Local SQLite</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
