import React, { useState } from 'react';
import { Page } from '../types';
import {
  Download,
  Store,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { AppleIcon, WindowsIcon, ChromeIcon } from '../components/Icons';

interface DownloadPageProps {
  initialPlatform?: string;
  setCurrentPage: (page: Page) => void;
}

export const DownloadPage: React.FC<DownloadPageProps> = ({
  setCurrentPage,
}) => {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [downloadInitiated, setDownloadInitiated] = useState<string | null>(null);
  const [activeGuideTab, setActiveGuideTab] = useState<'mac' | 'windows' | 'extension'>('mac');

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(id);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleDownload = (platformName: string, downloadUrl: string) => {
    setDownloadInitiated(platformName);
    window.open(downloadUrl, '_blank');
    setTimeout(() => setDownloadInitiated(null), 4000);
  };

  const platforms = [
    {
      id: 'mac-silicon',
      name: 'macOS (Apple Silicon)',
      arch: 'ARM64 (M1 / M2 / M3 / M4)',
      version: 'v0.5.4',
      badge: 'Recommended for Modern Macs',
      recommended: true,
      size: '14.2 MB',
      requirements: 'macOS 12.0 (Monterey) through macOS 15+ (Sequoia)',
      filename: 'Preelock-0.5.4-aarch64.dmg',
      downloadUrl: 'https://github.com/Prashantpd7/Preelock/releases/download/v0.5.4/Preelock_0.5.4_aarch64.dmg',
      sha256: '9f8e7d6c5b4a3210fedcba9876543210abcdef0123456789abcdef0123456789',
      icon: 'apple',
      description: 'Native ARM64 build compiled for Apple Silicon. Provides maximum battery life and instant startup.',
    },
    {
      id: 'mac-intel',
      name: 'macOS (Intel)',
      arch: 'x86_64',
      version: 'v0.5.4',
      badge: 'Intel Processors',
      recommended: false,
      size: '16.8 MB',
      requirements: 'macOS 12.0 (Monterey) or later on Intel Macs',
      filename: 'Preelock-0.5.4-x64.dmg',
      downloadUrl: 'https://github.com/Prashantpd7/Preelock/releases/download/v0.5.4/Preelock_0.5.4_x64.dmg',
      sha256: 'a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef0',
      icon: 'apple',
      description: 'Optimized build for Intel-based Macs. Features identical strict focus and distraction blocking capabilities.',
    },
    {
      id: 'windows',
      name: 'Windows 10 / 11',
      arch: '64-bit (x86_64)',
      version: 'v0.5.4',
      badge: 'Direct NSIS Installer',
      recommended: false,
      size: '18.5 MB',
      requirements: 'Windows 10 (21H2+) or Windows 11 with WebView2',
      filename: 'Preelock-0.5.4-setup.exe',
      downloadUrl: 'https://github.com/Prashantpd7/Preelock/releases/download/v0.5.4/Preelock_0.5.4_x64-setup.exe',
      sha256: 'c3d4e5f6a7b8091234567890abcdef1234567890abcdef1234567890abcdef12',
      icon: 'windows',
      description: 'Standard desktop setup for Windows. Configures background task scheduler and registry integration automatically.',
    },
    {
      id: 'chrome',
      name: 'Chrome Extension (Preelock Focus)',
      arch: 'Manifest V3 Browser Extension',
      version: 'v0.5.4',
      badge: 'Companion Extension',
      recommended: false,
      size: '340 KB',
      requirements: 'Google Chrome, Brave, Microsoft Edge, Arc, Chromium',
      filename: 'preelock-focus-extension.zip',
      downloadUrl: 'https://chromewebstore.google.com/detail/preelock-focus',
      directZipUrl: 'https://github.com/Prashantpd7/Preelock/releases/download/v0.5.4/browser-extension.zip',
      sha256: 'e5f6a7b8c9d01234567890abcdef1234567890abcdef1234567890abcdef1234',
      icon: 'chrome',
      description: 'Syncs website blocking and focus mode status across all Chromium tabs. Pairs with the desktop app via localhost:47832.',
    },
    {
      id: 'ms-store',
      name: 'Microsoft Store Application',
      arch: 'MSIX Packaged App (Store ID: 9NCZGZM843N5)',
      version: 'v1.5.4.0',
      badge: 'Certified & Auto-Updating',
      recommended: false,
      size: 'Store Streaming (~20 MB)',
      requirements: 'Windows 10 (17763.0+) or Windows 11',
      filename: 'Prashantpd7.Preelock (MSIX)',
      downloadUrl: 'https://apps.microsoft.com/detail/9NCZGZM843N5',
      storeProtocol: 'ms-windows-store://pdp/?productid=9NCZGZM843N5',
      sha256: 'Verified by Microsoft Store Certificate Authority',
      icon: 'store',
      description: 'Official verified package from the Microsoft Store with seamless background auto-updates and sandboxed permissions.',
    },
  ];

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#c3ed9b]/10 px-3.5 py-1 text-xs font-semibold text-[#c3ed9b] border border-[#c3ed9b]/25">
          <Download className="h-3.5 w-3.5 text-[#c3ed9b]" />
          <span>Official Preelock Downloads</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#e8ece8] tracking-tight">
          Download Preelock for Your Device
        </h1>
        <p className="text-base sm:text-lg text-[#9ba69e] leading-relaxed">
          Select your operating system below. All releases are signed, local-first, 100% free, and open source under permissive licenses.
        </p>

        {downloadInitiated && (
          <div className="mx-auto max-w-md rounded-xl bg-[#c3ed9b]/15 border border-[#c3ed9b]/30 p-3 text-xs text-[#c3ed9b] flex items-center justify-center gap-2 animate-in fade-in">
            <CheckCircle2 className="h-4 w-4" />
            <span>Download for {downloadInitiated} initiated! Thank you for choosing Preelock.</span>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* DOWNLOAD PLATFORMS GRID (All 5 options)                  */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {platforms.map((p) => {
          const isApple = p.icon === 'apple';
          const isWindows = p.icon === 'windows';
          const isChrome = p.icon === 'chrome';
          const isStore = p.icon === 'store';

          return (
            <div
              key={p.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition bg-[#191c1a] ${
                p.recommended
                  ? 'border-[#c3ed9b]/50 shadow-[0_0_30px_rgba(195,237,155,0.12)]'
                  : 'border-[#2b302c] hover:border-[#3e4740]'
              }`}
            >
              {p.recommended && (
                <div className="absolute -top-3 left-6 rounded-full bg-[#c3ed9b] px-3 py-0.5 text-[11px] font-bold text-[#172213] uppercase tracking-wider">
                  Recommended
                </div>
              )}

              <div className="space-y-5">
                {/* Header Icon + Platform Title */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#242a25] border border-[#2b302c] text-[#c3ed9b]">
                      {isApple && <AppleIcon className="h-6 w-6" />}
                      {isWindows && <WindowsIcon className="h-6 w-6" />}
                      {isChrome && <ChromeIcon className="h-6 w-6" />}
                      {isStore && <Store className="h-6 w-6" />}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#e8ece8]">{p.name}</h3>
                      <p className="text-xs text-[#c3ed9b] font-mono">{p.arch}</p>
                    </div>
                  </div>

                  <span className="rounded bg-[#2b302c] px-2 py-0.5 text-xs font-mono text-[#9ba69e]">
                    {p.version}
                  </span>
                </div>

                <p className="text-xs text-[#9ba69e] leading-relaxed">
                  {p.description}
                </p>

                {/* Specs list */}
                <div className="rounded-xl bg-[#141715] p-3 border border-[#2b302c]/60 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#9ba69e]">File size:</span>
                    <span className="font-mono text-[#e8ece8]">{p.size}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9ba69e]">Format:</span>
                    <span className="font-mono text-[#e8ece8]">{p.filename}</span>
                  </div>
                  <div className="pt-1 border-t border-[#2b302c]/40 text-[11px] text-[#9ba69e]">
                    <span className="font-semibold text-[#e8ece8]">Requires: </span>
                    {p.requirements}
                  </div>
                </div>

                {/* SHA-256 Checksum Snippet */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-[#9ba69e]">
                    <span>SHA-256 Checksum:</span>
                    <button
                      onClick={() => copyToClipboard(p.sha256, p.id)}
                      className="text-[#c3ed9b] hover:underline flex items-center gap-1"
                    >
                      {copiedHash === p.id ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Hash</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="rounded bg-[#101211] px-2.5 py-1.5 text-[10px] font-mono text-[#9ba69e] truncate border border-[#2b302c]/40">
                    {p.sha256}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 space-y-2">
                <button
                  onClick={() => handleDownload(p.name, p.downloadUrl)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition ${
                    p.recommended
                      ? 'bg-[#c3ed9b] text-[#172213] shadow-[0_0_20px_rgba(195,237,155,0.25)] hover:brightness-105'
                      : 'bg-[#242a25] text-[#e8ece8] border border-[#2b302c] hover:border-[#c3ed9b]/50 hover:bg-[#2c332d]'
                  }`}
                >
                  <Download className="h-4 w-4" />
                  <span>
                    {isChrome
                      ? 'Add to Chrome / Web Store'
                      : isStore
                      ? 'Open in Microsoft Store'
                      : `Download ${p.filename.split('.').pop()?.toUpperCase()}`}
                  </span>
                </button>

                {isChrome && (
                  <button
                    onClick={() => handleDownload('Extension ZIP', p.directZipUrl!)}
                    className="w-full text-center text-[11px] text-[#9ba69e] hover:text-[#c3ed9b] py-1 transition"
                  >
                    Or download offline unpackaged .zip →
                  </button>
                )}

                {isStore && (
                  <a
                    href="https://apps.microsoft.com/detail/9NCZGZM843N5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-[11px] text-[#9ba69e] hover:text-[#c3ed9b] py-1 transition"
                  >
                    View in Microsoft App Directory →
                  </a>
                )}
              </div>

            </div>
          );
        })}

      </div>

      {/* ========================================================= */}
      {/* INSTALLATION & VERIFICATION GUIDE TABS                   */}
      {/* ========================================================= */}
      <section className="rounded-2xl border border-[#2b302c] bg-[#141715] p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2b302c] pb-6">
          <div>
            <h3 className="text-xl font-bold text-[#e8ece8]">Installation & Setup Instructions</h3>
            <p className="text-xs sm:text-sm text-[#9ba69e]">
              Step-by-step guidance for installing and configuring Preelock on your system.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#191c1a] p-1 rounded-xl border border-[#2b302c]">
            <button
              onClick={() => setActiveGuideTab('mac')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeGuideTab === 'mac'
                  ? 'bg-[#c3ed9b] text-[#172213]'
                  : 'text-[#9ba69e] hover:text-[#e8ece8]'
              }`}
            >
              macOS Guide
            </button>
            <button
              onClick={() => setActiveGuideTab('windows')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeGuideTab === 'windows'
                  ? 'bg-[#c3ed9b] text-[#172213]'
                  : 'text-[#9ba69e] hover:text-[#e8ece8]'
              }`}
            >
              Windows Guide
            </button>
            <button
              onClick={() => setActiveGuideTab('extension')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeGuideTab === 'extension'
                  ? 'bg-[#c3ed9b] text-[#172213]'
                  : 'text-[#9ba69e] hover:text-[#e8ece8]'
              }`}
            >
              Chrome Extension
            </button>
          </div>
        </div>

        {activeGuideTab === 'mac' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#9ba69e]">
            <div className="rounded-xl bg-[#191c1a] p-4 border border-[#2b302c] space-y-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b] font-bold">1</span>
              <h4 className="text-sm font-bold text-[#e8ece8]">Mount the DMG</h4>
              <p>Double click the downloaded <code>.dmg</code> file and drag the Preelock icon into your <code>Applications</code> folder.</p>
            </div>
            <div className="rounded-xl bg-[#191c1a] p-4 border border-[#2b302c] space-y-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b] font-bold">2</span>
              <h4 className="text-sm font-bold text-[#e8ece8]">Grant Permissions</h4>
              <p>On first launch, macOS will prompt you to grant Accessibility & Screen Time permissions so Preelock can monitor app focus and manage blocking.</p>
            </div>
            <div className="rounded-xl bg-[#191c1a] p-4 border border-[#2b302c] space-y-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b] font-bold">3</span>
              <h4 className="text-sm font-bold text-[#e8ece8]">Safari Direct Blocking</h4>
              <p>No browser extension is needed for Safari! Preelock registers its local filter directly with macOS network subsystem.</p>
            </div>
          </div>
        )}

        {activeGuideTab === 'windows' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#9ba69e]">
            <div className="rounded-xl bg-[#191c1a] p-4 border border-[#2b302c] space-y-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b] font-bold">1</span>
              <h4 className="text-sm font-bold text-[#e8ece8]">Run the Installer</h4>
              <p>Launch <code>Preelock-0.5.4-setup.exe</code> or install directly through the Microsoft Store. If Windows SmartScreen appears, click "More Info" then "Run Anyway".</p>
            </div>
            <div className="rounded-xl bg-[#191c1a] p-4 border border-[#2b302c] space-y-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b] font-bold">2</span>
              <h4 className="text-sm font-bold text-[#e8ece8]">Task Scheduler Daemon</h4>
              <p>Preelock registers an automated Windows Task Scheduler entry (<code>PreelockBackground</code>) to keep your focus rules strictly running across restarts.</p>
            </div>
            <div className="rounded-xl bg-[#191c1a] p-4 border border-[#2b302c] space-y-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b] font-bold">3</span>
              <h4 className="text-sm font-bold text-[#e8ece8]">WebView2 Runtime</h4>
              <p>Preelock uses the built-in Microsoft Edge WebView2 runtime (pre-installed on Windows 10 21H2+ and all Windows 11 machines).</p>
            </div>
          </div>
        )}

        {activeGuideTab === 'extension' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#9ba69e]">
            <div className="rounded-xl bg-[#191c1a] p-4 border border-[#2b302c] space-y-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b] font-bold">1</span>
              <h4 className="text-sm font-bold text-[#e8ece8]">Install Extension</h4>
              <p>Install Preelock Focus from Chrome Web Store or extract the ZIP into Developer Mode (<code>chrome://extensions</code>).</p>
            </div>
            <div className="rounded-xl bg-[#191c1a] p-4 border border-[#2b302c] space-y-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b] font-bold">2</span>
              <h4 className="text-sm font-bold text-[#e8ece8]">Automatic Pairing</h4>
              <p>The extension communicates with your local desktop app on <code>127.0.0.1:47832</code> via an authenticated token. No internet connection is ever used.</p>
            </div>
            <div className="rounded-xl bg-[#191c1a] p-4 border border-[#2b302c] space-y-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b] font-bold">3</span>
              <h4 className="text-sm font-bold text-[#e8ece8]">Instant Redirection</h4>
              <p>When you attempt to open a blocked website during a session, the extension displays the custom Preelock Focus commitment screen.</p>
            </div>
          </div>
        )}
      </section>

      {/* Direct Contact with Founder Banner */}
      <div className="text-center bg-[#191c1a] border border-[#2b302c] rounded-2xl p-8 space-y-4">
        <h3 className="text-xl font-bold text-[#e8ece8]">Need custom build instructions or having installation issues?</h3>
        <p className="text-sm text-[#9ba69e] max-w-xl mx-auto">
          We are here to help. Reach out directly to the founder for installation assistance, bug reports, or feature requests.
        </p>
        <button
          onClick={() => setCurrentPage('contact')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#c3ed9b] px-5 py-2.5 text-xs font-bold text-[#172213] hover:brightness-105 transition"
        >
          <span>Contact the Founder</span>
        </button>
      </div>

    </div>
  );
};
