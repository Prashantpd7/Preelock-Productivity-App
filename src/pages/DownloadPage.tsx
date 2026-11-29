import React from 'react';
import { ArrowDownToLine, ArrowRight, ExternalLink, ShieldCheck, Store } from 'lucide-react';
import { Page } from '../types';
import { AppleIcon, ChromeIcon, WindowsIcon } from '../components/Icons';

interface DownloadPageProps {
  initialPlatform?: string;
  setCurrentPage: (page: Page) => void;
}

type DownloadAction = {
  href: string;
  label: string;
  download?: string;
  external?: boolean;
};

type DownloadCard = {
  id: string;
  name: string;
  detail: string;
  format: string;
  requirements: string;
  description: string;
  icon: 'apple' | 'chrome' | 'store' | 'windows';
  actions: DownloadAction[];
};

const platforms: DownloadCard[] = [
  {
    id: 'ms-store',
    name: 'Microsoft Store',
    detail: 'Windows · Store listing',
    format: 'Microsoft Store',
    requirements: 'Windows 10 / 11',
    description: 'Install Preelock from its Microsoft Store listing.',
    icon: 'store',
    actions: [{
      href: 'https://apps.microsoft.com/detail/9mszq1bg05p6?hl=en-US&gl=IN',
      label: 'Open Microsoft Store',
      external: true,
    }],
  },
  {
    id: 'mac-silicon',
    name: 'macOS · Apple Silicon',
    detail: 'ARM64 · Apple M-series',
    format: 'Disk image (.dmg)',
    requirements: 'macOS 12 or later · Apple Silicon',
    description: 'Native build for Apple Silicon Macs. Safari website controls are included in the desktop app.',
    icon: 'apple',
    actions: [{
      href: '/downloads/Preelock-macOS-Apple-Silicon.dmg',
      label: 'Download for Apple Silicon',
      download: 'Preelock-macOS-Apple-Silicon.dmg',
    }],
  },
  {
    id: 'mac-intel',
    name: 'macOS · Intel',
    detail: 'x86_64',
    format: 'Disk image (.dmg)',
    requirements: 'macOS 12 or later · Intel',
    description: 'Build for Intel-based Macs. Safari website controls are included in the desktop app.',
    icon: 'apple',
    actions: [{
      href: '/downloads/Preelock-macOS-Intel.dmg',
      label: 'Download for Intel Mac',
      download: 'Preelock-macOS-Intel.dmg',
    }],
  },
  {
    id: 'windows',
    name: 'Windows 10 / 11',
    detail: '64-bit · x86_64',
    format: 'Installer (.exe)',
    requirements: 'Windows 10 (21H2+) or Windows 11 · WebView2',
    description: 'Standard 64-bit Windows installer. WebView2 is required.',
    icon: 'windows',
    actions: [{
      href: '/downloads/Preelock-Windows-Setup.exe',
      label: 'Download Windows installer',
      download: 'Preelock-Windows-Setup.exe',
    }],
  },
  {
    id: 'chromium',
    name: 'Chromium Browser Extension',
    detail: 'Chrome Web Store',
    format: 'Browser extension',
    requirements: 'Chrome or a compatible Chromium browser · pair with Preelock Desktop',
    description: 'Install the extension from the Chrome Web Store, then connect it to the Preelock desktop app.',
    icon: 'chrome',
    actions: [{
      href: 'https://chromewebstore.google.com/detail/preelock/pfdhedjbablcphabdakgmdkiijddhepd',
      label: 'Open Chrome Web Store',
      external: true,
    }],
  },
];

export const DownloadPage: React.FC<DownloadPageProps> = ({ setCurrentPage }) => {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <header className="mx-auto max-w-3xl space-y-5 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#e8ece8] sm:text-5xl">
          Get Preelock for your setup
        </h1>
        <p className="text-base leading-relaxed text-[#9ba69e] sm:text-lg">
          Choose a desktop app, install from your app store, or add the companion browser extension.
        </p>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setCurrentPage('install-guide')}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#c3ed9b]/35 bg-[#c3ed9b]/[0.09] px-5 py-2.5 text-sm font-semibold text-[#c3ed9b] shadow-[0_0_24px_rgba(195,237,155,0.08)] transition hover:border-[#c3ed9b]/60 hover:bg-[#c3ed9b]/[0.15]"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Installation and safety guide</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="mx-auto max-w-3xl rounded-xl border border-amber-200/15 bg-amber-100/[0.04] px-4 py-3 text-left text-xs leading-5 text-[#b8c0b8]">
          <span className="font-semibold text-[#e8ece8]">Before installing:</span>{' '}
          macOS may warn because the public Mac app is not Apple-notarized. The
          direct Windows installer is unsigned and may show a SmartScreen
          warning. Follow the{' '}
          <button
            type="button"
            onClick={() => setCurrentPage('install-guide')}
            className="font-semibold text-[#c3ed9b] underline underline-offset-2 hover:brightness-110"
          >
            installation and safety guide
          </button>
          ; never disable your system&apos;s security protections to install an app.
        </div>
      </header>

      <section aria-label="Preelock downloads" className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {platforms.map((platform) => (
          <article
            key={platform.id}
            className="flex flex-col justify-between rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 transition hover:border-[#3e4740] sm:p-7"
          >
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2b302c] bg-[#242a25] text-[#c3ed9b]">
                  {platform.icon === 'apple' && <AppleIcon className="h-6 w-6" />}
                  {platform.icon === 'chrome' && <ChromeIcon className="h-6 w-6" />}
                  {platform.icon === 'store' && <Store className="h-6 w-6" />}
                  {platform.icon === 'windows' && <WindowsIcon className="h-6 w-6" />}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#e8ece8]">{platform.name}</h2>
                  <p className="text-xs text-[#c3ed9b]">{platform.detail}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#9ba69e]">{platform.description}</p>

              <dl className="space-y-2 rounded-xl border border-[#2b302c]/60 bg-[#141715] p-3 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#9ba69e]">Format</dt>
                  <dd className="text-right font-medium text-[#e8ece8]">{platform.format}</dd>
                </div>
                <div className="border-t border-[#2b302c]/40 pt-2 text-[11px] leading-relaxed text-[#9ba69e]">
                  <dt className="inline font-semibold text-[#e8ece8]">Requires: </dt>
                  <dd className="inline">{platform.requirements}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-2 pt-6">
              {platform.actions.map((action) => (
                <a
                  key={action.href}
                  href={action.href}
                  download={action.download}
                  target={action.external ? '_blank' : undefined}
                  rel={action.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#2b302c] bg-[#242a25] px-3 py-2 text-center text-xs font-bold text-[#e8ece8] transition hover:border-[#c3ed9b]/50 hover:bg-[#2c332d]"
                >
                  {action.external ? <ExternalLink className="h-4 w-4" /> : <ArrowDownToLine className="h-4 w-4" />}
                  {action.label}
                </a>
              ))}
            </div>
          </article>
        ))}

      </section>

      <section className="space-y-4 text-center">
        <h2 className="text-lg font-bold text-[#e8ece8]">Need help installing?</h2>
        <p className="mx-auto max-w-xl text-sm text-[#9ba69e]">
          Read the step-by-step trust &amp; permissions guide or contact us for installation help, bug reports, or feature requests.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setCurrentPage('install-guide')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2b302c] bg-[#191c1a] px-5 py-3 text-sm font-semibold text-[#e8ece8] transition hover:border-[#c3ed9b]/50 hover:text-[#c3ed9b]"
          >
            <ShieldCheck className="h-4 w-4 text-[#c3ed9b]" />
            Installation and safety guide
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage('contact')}
            className="rounded-xl bg-[#c3ed9b] px-5 py-3 text-sm font-bold text-[#172213] transition hover:brightness-105"
          >
            Contact Preelock
          </button>
        </div>
      </section>
    </div>
  );
};
