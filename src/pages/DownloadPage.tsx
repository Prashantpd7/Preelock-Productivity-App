import React, { useState } from 'react';
import { ArrowDownToLine, ExternalLink, Store } from 'lucide-react';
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
  const [activeGuideTab, setActiveGuideTab] = useState<'mac' | 'windows' | 'chromium'>('mac');

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      <header className="mx-auto max-w-3xl space-y-5 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#e8ece8] sm:text-5xl">
          Get Preelock for your setup
        </h1>
        <p className="text-base leading-relaxed text-[#9ba69e] sm:text-lg">
          Choose a desktop app, install from your app store, or add the companion browser extension.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
          <a
            href="#installation-guide"
            className="font-semibold text-[#c3ed9b] hover:underline"
          >
            Installation and safety guide
          </a>
          <a
            href="/downloads/SHA256SUMS.txt"
            download="Preelock-SHA256SUMS.txt"
            className="inline-flex items-center gap-1.5 font-semibold text-[#c3ed9b] hover:underline"
          >
            Download file checksums
            <ArrowDownToLine className="h-4 w-4" />
          </a>
        </div>

        <div className="mx-auto max-w-3xl rounded-xl border border-amber-200/15 bg-amber-100/[0.04] px-4 py-3 text-left text-xs leading-5 text-[#b8c0b8]">
          <span className="font-semibold text-[#e8ece8]">Before installing:</span>{' '}
          macOS may warn because the public Mac app is not Apple-notarized. The
          direct Windows installer is unsigned and may show a SmartScreen
          warning. Follow the on-page guide; never disable your system&apos;s
          security protections to install an app.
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

      <section
        id="installation-guide"
        className="scroll-mt-24 space-y-6 rounded-2xl border border-[#2b302c] bg-[#141715] p-6 sm:p-10"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#2b302c] pb-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#e8ece8]">Installation and safety guide</h2>
            <p className="mt-1 text-sm text-[#9ba69e]">
              Current steps for installing Preelock and connecting browser controls.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Installation guides">
            {([
              ['mac', 'macOS app'],
              ['windows', 'Windows app'],
              ['chromium', 'Chrome extension'],
            ] as const).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeGuideTab === tab}
                onClick={() => setActiveGuideTab(tab)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  activeGuideTab === tab
                    ? 'bg-[#c3ed9b] text-[#172213]'
                    : 'bg-[#191c1a] text-[#9ba69e] hover:text-[#e8ece8]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {activeGuideTab === 'mac' && (
          <div className="grid gap-4 text-sm text-[#9ba69e] md:grid-cols-2">
            <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-5">
              <h3 className="font-bold text-[#e8ece8]">Install the Mac app</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed">
                <li>Choose the Apple Silicon or Intel disk image above.</li>
                <li>Open the downloaded <code>.dmg</code> and drag Preelock into Applications.</li>
                <li>Eject the disk image, then launch Preelock from Applications.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-5">
              <h3 className="font-bold text-[#e8ece8]">If macOS shows a trust warning</h3>
              <p className="mt-3 leading-relaxed">
                The public app is not Apple-notarized, so macOS may say it cannot verify the developer.
                If you trust the download, check System Settings → Privacy &amp; Security for an
                available Open Anyway option. If it is unavailable or your Mac is managed, stop and
                contact your administrator. Do not disable Gatekeeper, remove quarantine, or run
                security-bypass commands.
              </p>
            </div>
          </div>
        )}

        {activeGuideTab === 'windows' && (
          <div className="grid gap-4 text-sm text-[#9ba69e] md:grid-cols-2">
            <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-5">
              <h3 className="font-bold text-[#e8ece8]">Install the Windows app</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed">
                <li>Use the Microsoft Store listing or download the 64-bit installer above.</li>
                <li>Open the installer and follow its prompts.</li>
                <li>Launch Preelock from the Start menu and follow its setup guide.</li>
              </ol>
              <p className="mt-3 leading-relaxed">
                WebView2 is required. It is included with Windows 11 and is commonly present on
                Windows 10; the installer may need internet access if it must install the runtime.
              </p>
            </div>
            <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-5">
              <h3 className="font-bold text-[#e8ece8]">If SmartScreen shows a warning</h3>
              <p className="mt-3 leading-relaxed">
                The direct installer is unsigned and may show a publisher or reputation warning.
                Only proceed if you trust this download and Windows offers an approval choice.
                If your device or organization blocks it, stop and contact your administrator.
                Never disable SmartScreen, Defender, antivirus, or Smart App Control.
              </p>
            </div>
          </div>
        )}

        {activeGuideTab === 'chromium' && (
          <div className="grid gap-4 text-sm text-[#9ba69e] md:grid-cols-2">
            <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-5">
              <h3 className="font-bold text-[#e8ece8]">Install from the Chrome Web Store</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed">
                <li>Open the official Preelock listing using the button above.</li>
                <li>Choose the browser&apos;s install option on the listing.</li>
                <li>Open Preelock Desktop → Connections and follow the browser-pairing steps.</li>
                <li>Pair the browser profile you use and test the connection in Preelock.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-5">
              <h3 className="font-bold text-[#e8ece8]">Browser coverage</h3>
              <p className="mt-3 leading-relaxed">
                Website rules apply to the paired supported browser profile and require the desktop
                app. Other profiles and browsers may not be covered. If a browser or organization
                blocks installing the extension, do not bypass its policy.
              </p>
            </div>
          </div>
        )}

        <div className="border-t border-[#2b302c] pt-5 text-xs leading-relaxed text-[#9ba69e]">
          Desktop installers are hosted by this website. You can verify their SHA-256 checksums with
          the <a href="/downloads/SHA256SUMS.txt" download="Preelock-SHA256SUMS.txt" className="font-semibold text-[#c3ed9b] underline underline-offset-2">downloadable checksum file</a>.
          A checksum confirms a file matches the published value; it does not prove publisher identity.
        </div>
      </section>

      <section className="space-y-3 text-center">
        <h2 className="text-lg font-bold text-[#e8ece8]">Need help installing?</h2>
        <p className="mx-auto max-w-xl text-sm text-[#9ba69e]">
          Contact us for installation help, questions, bug reports, or feature requests.
        </p>
        <button
          onClick={() => setCurrentPage('contact')}
          className="rounded-xl bg-[#c3ed9b] px-5 py-3 text-sm font-bold text-[#172213] transition hover:brightness-105"
        >
          Contact Preelock
        </button>
      </section>
    </div>
  );
};
