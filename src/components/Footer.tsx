import React from 'react';
import { Page } from '../types';
import { ExternalLink, Mail, Download } from 'lucide-react';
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
    <footer className="border-t border-[#2b302c] bg-[#141715] pt-16 pb-12 text-[#9ba69e]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-[#2b302c] bg-[#191c1a]">
                <img
                  src="/assets/preelock-logo.png"
                  alt="Preelock"
                  className="h-6 w-6 object-contain"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#e8ece8]">Preelock</span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#9ba69e]">
              A local-first focus and screen-time companion for macOS and Windows.
              Plan sessions, set useful boundaries, and keep your history on your device.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-2 text-xs">
              <a
                href="https://github.com/Prashantpd7/Preelock-Productivity-App"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#9ba69e] transition hover:text-[#c3ed9b]"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="mailto:prashantdwivedi2112@gmail.com"
                className="inline-flex items-center gap-2 text-[#9ba69e] transition hover:text-[#c3ed9b]"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <a
                href="https://www.linkedin.com/in/prashantpd7/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#9ba69e] transition hover:text-[#c3ed9b]"
              >
                <ExternalLink className="h-4 w-4" />
                LinkedIn
              </a>
              <button
                onClick={() => navigateTo('download')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#c3ed9b]/30 bg-[#c3ed9b]/10 px-3 py-1.5 text-xs font-semibold text-[#c3ed9b] transition hover:bg-[#c3ed9b]/20"
              >
                <Download className="h-3.5 w-3.5" />
                Get Preelock
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#e8ece8]">Navigation</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigateTo('home')} className="transition hover:text-[#c3ed9b]">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('home', 'features')} className="transition hover:text-[#c3ed9b]">
                  Features Overview
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('home', 'demo-preview')} className="transition hover:text-[#c3ed9b]">
                  App Walkthrough
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('home', 'why-local')} className="transition hover:text-[#c3ed9b]">
                  Why Local-First
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('home', 'faq')} className="transition hover:text-[#c3ed9b]">
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('install-guide')} className="transition hover:text-[#c3ed9b]">
                  Installation &amp; Safety Guide
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#e8ece8]">Platforms</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => navigateTo('download')} className="transition hover:text-[#c3ed9b]">
                  macOS · Apple Silicon
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('download')} className="transition hover:text-[#c3ed9b]">
                  macOS · Intel
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('download')} className="transition hover:text-[#c3ed9b]">
                  Windows 10 / 11
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('download')} className="transition hover:text-[#c3ed9b]">
                  Chrome Web Store Extension
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('download')} className="transition hover:text-[#c3ed9b]">
                  Microsoft Store
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
