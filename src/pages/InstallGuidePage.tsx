import React, { useState } from 'react';
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import { InstallGuidePlatform, Page } from '../types';
import { AppleIcon, ChromeIcon, WindowsIcon } from '../components/Icons';
import {
  FlowStepNode,
  GuideFlowDiagram,
  MacAppPermissionsDiagram,
  MacDmgDragDiagram,
  MacGatekeeperAlertDiagram,
  MacPrivacySecurityDiagram,
  WindowsDownloadKeepDiagram,
  WindowsPermissionsDiagram,
  WindowsSmartScreenDiagram,
  WindowsStoreDiagram,
  WindowsUacSecurityDiagram,
} from '../components/InstallDiagrams';

interface InstallGuidePageProps {
  initialPlatform?: InstallGuidePlatform;
  setCurrentPage: (page: Page) => void;
}

const detectDefaultPlatform = (): InstallGuidePlatform => {
  if (typeof navigator === 'undefined') return 'windows-exe';
  const ua = `${navigator.platform} ${navigator.userAgent}`.toLowerCase();
  if (ua.includes('mac')) return 'macos';
  return 'windows-exe';
};

const MICROSOFT_STORE_URL = 'https://apps.microsoft.com/detail/9mszq1bg05p6?hl=en-US&gl=IN';
const CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/preelock/pfdhedjbablcphabdakgmdkiijddhepd';

const windowsStoreFlow: FlowStepNode[] = [
  { step: '01', label: 'Open Store', sublabel: 'Visit Microsoft Store listing' },
  { step: '02', label: 'Click Get', sublabel: 'Store-signed, no warning', tone: 'trust' },
  { step: '03', label: 'Launch App', sublabel: 'Open from Start Menu' },
  { step: '04', label: 'Allow Setup', sublabel: 'Review local permissions', tone: 'trust' },
  { step: '05', label: 'Pair Browser', sublabel: 'Connect Chrome / Edge' },
];

const windowsExeFlow: FlowStepNode[] = [
  { step: '01', label: 'Download .exe', sublabel: 'Keep file if browser asks' },
  { step: '02', label: 'SmartScreen', sublabel: 'Click "More info"', tone: 'warning' },
  { step: '03', label: 'Trust App', sublabel: 'Click "Run anyway"', tone: 'trust' },
  { step: '04', label: 'Allow UAC', sublabel: 'Click "Yes" to install', tone: 'trust' },
  { step: '05', label: 'Permissions', sublabel: 'Allow background & browser' },
];

const macOsFlow: FlowStepNode[] = [
  { step: '01', label: 'Move to Apps', sublabel: 'Drag .app into Applications' },
  { step: '02', label: 'First Alert', sublabel: 'Click "Done" (not Trash)', tone: 'warning' },
  { step: '03', label: 'Open Anyway', sublabel: 'Privacy & Security → Security', tone: 'trust' },
  { step: '04', label: 'Confirm Mac', sublabel: 'Touch ID or password', tone: 'trust' },
  { step: '05', label: 'Allow Apps', sublabel: 'Accessibility & Safari' },
];

interface StepRowProps {
  stepNumber: string;
  title: string;
  badge?: string;
  badgeTone?: 'accent' | 'amber';
  children: React.ReactNode;
  diagram: React.ReactNode;
}

const StepRow: React.FC<StepRowProps> = ({
  stepNumber,
  title,
  badge,
  badgeTone = 'accent',
  children,
  diagram,
}) => (
  <article className="grid grid-cols-1 items-start gap-6 rounded-2xl border border-[#2b302c] bg-[#141715] p-6 sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="rounded-lg bg-[#c3ed9b] px-2.5 py-1 font-mono text-xs font-extrabold text-[#172213]">
          STEP {stepNumber}
        </span>
        {badge && (
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
              badgeTone === 'amber'
                ? 'border-amber-300/30 bg-amber-200/10 text-amber-200'
                : 'border-[#c3ed9b]/30 bg-[#c3ed9b]/10 text-[#c3ed9b]'
            }`}
          >
            {badge}
          </span>
        )}
      </div>

      <h3 className="text-xl font-bold tracking-tight text-[#e8ece8] sm:text-2xl">
        {title}
      </h3>

      <div className="space-y-3 text-sm leading-relaxed text-[#9ba69e]">
        {children}
      </div>
    </div>

    <div className="w-full">{diagram}</div>
  </article>
);

export const InstallGuidePage: React.FC<InstallGuidePageProps> = ({
  initialPlatform,
  setCurrentPage,
}) => {
  const [selectedPlatform, setSelectedPlatform] = useState<InstallGuidePlatform>(
    () => initialPlatform ?? detectDefaultPlatform()
  );

  const scrollTopAndSelect = (platform: InstallGuidePlatform) => {
    setSelectedPlatform(platform);
    const section = document.getElementById('guide-walkthrough');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Top-Left Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setCurrentPage('download')}
          className="group inline-flex items-center gap-2 rounded-xl border border-[#2b302c] bg-[#191c1a] px-4 py-2.5 text-sm font-semibold text-[#e8ece8] transition hover:border-[#c3ed9b]/50 hover:bg-[#212622] hover:text-[#c3ed9b]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Downloads</span>
        </button>

        <span className="hidden items-center gap-2 rounded-full border border-[#2b302c] bg-[#141715] px-3.5 py-1.5 text-xs text-[#9ba69e] sm:inline-flex">
          <ShieldCheck className="h-3.5 w-3.5 text-[#c3ed9b]" />
          <span>Official Installation &amp; Safety Guide</span>
        </span>
      </div>

      {/* Hero Header */}
      <header className="mx-auto max-w-3xl space-y-5 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#c3ed9b]/25 bg-[#c3ed9b]/[0.08] px-3.5 py-1.5 text-xs font-semibold text-[#c3ed9b]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Step-by-step setup &amp; trust guide</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#e8ece8] sm:text-5xl">
          How to install &amp; trust Preelock
        </h1>

        <p className="text-sm leading-relaxed text-[#9ba69e] sm:text-base">
          Preelock is free and open source, and we have not paid for a commercial Apple or
          Microsoft code-signing certificate yet. Because of that, macOS and the direct Windows{' '}
          <code className="rounded bg-[#191c1a] px-1.5 py-0.5 text-xs text-[#e8ece8]">.exe</code>{' '}
          installer show an unverified-publisher warning. Pick your setup method below to safely
          approve Preelock and enable its app permissions.
        </p>

        <div className="grid grid-cols-1 gap-2.5 pt-2 text-left sm:grid-cols-3">
          {[
            ['100% Free & Open Source', 'MIT licensed — no account, no cloud tracking'],
            ['Why Warnings Appear', 'No paid Apple/Microsoft signing cert yet'],
            ['Safe Built-In Approval', 'Never turn off Gatekeeper or SmartScreen'],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-xl border border-[#2b302c] bg-[#141715]/90 px-4 py-3"
            >
              <p className="flex items-center gap-1.5 text-xs font-bold text-[#e8ece8]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#c3ed9b]" />
                {title}
              </p>
              <p className="mt-1 text-[11px] leading-4 text-[#9ba69e]">{desc}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Platform Selector: 2 Options for Windows + 1 Option for Mac */}
      <section aria-label="Choose your installation guide" className="space-y-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Windows Group (2 options) */}
          <div className="flex flex-col rounded-2xl border border-[#2b302c] bg-[#141715]/80 p-4 sm:p-5 lg:col-span-8">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <WindowsIcon className="h-4 w-4 text-[#c3ed9b]" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#e8ece8]">
                  Windows · 2 Options
                </span>
              </div>
              <span className="text-[11px] text-[#8f9b91]">Windows 10 / 11</span>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Windows Option 1: Microsoft Store */}
              <button
                type="button"
                onClick={() => setSelectedPlatform('windows-store')}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                  selectedPlatform === 'windows-store'
                    ? 'border-[#c3ed9b]/70 bg-[#c3ed9b]/[0.10] shadow-[0_0_28px_rgba(195,237,155,0.12)]'
                    : 'border-[#2b302c] bg-[#191c1a] hover:border-[#3e4740]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c3ed9b]/35 bg-[#c3ed9b]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#c3ed9b]">
                      <Store className="h-3 w-3" />
                      Option 1 · Recommended
                    </span>
                    {selectedPlatform === 'windows-store' && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c3ed9b]" />
                    )}
                  </div>
                  <h2 className="mt-3 text-base font-bold text-[#e8ece8]">
                    Microsoft Store
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#9ba69e]">
                    Signed store install with automatic updates and zero SmartScreen warning.
                  </p>
                </div>
                <p className="mt-3 text-[11px] font-semibold text-[#c3ed9b]">
                  {selectedPlatform === 'windows-store' ? 'Viewing guide below' : 'View Store guide →'}
                </p>
              </button>

              {/* Windows Option 2: Direct .exe Installer */}
              <button
                type="button"
                onClick={() => setSelectedPlatform('windows-exe')}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                  selectedPlatform === 'windows-exe'
                    ? 'border-[#c3ed9b]/70 bg-[#c3ed9b]/[0.10] shadow-[0_0_28px_rgba(195,237,155,0.12)]'
                    : 'border-[#2b302c] bg-[#191c1a] hover:border-[#3e4740]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-200/10 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                      <ShieldAlert className="h-3 w-3" />
                      Option 2 · Direct .exe
                    </span>
                    {selectedPlatform === 'windows-exe' && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c3ed9b]" />
                    )}
                  </div>
                  <h2 className="mt-3 text-base font-bold text-[#e8ece8]">
                    Direct Installer (.exe)
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#9ba69e]">
                    Unsigned 64-bit setup. Step-by-step guide to pass SmartScreen &amp; trust Preelock.
                  </p>
                </div>
                <p className="mt-3 text-[11px] font-semibold text-[#c3ed9b]">
                  {selectedPlatform === 'windows-exe' ? 'Viewing guide below' : 'View .exe guide →'}
                </p>
              </button>
            </div>
          </div>

          {/* macOS Group (1 option) */}
          <div className="flex flex-col rounded-2xl border border-[#2b302c] bg-[#141715]/80 p-4 sm:p-5 lg:col-span-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AppleIcon className="h-4 w-4 text-[#c3ed9b]" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#e8ece8]">
                  macOS · 1 Option
                </span>
              </div>
              <span className="text-[11px] text-[#8f9b91]">macOS 12+</span>
            </div>

            <button
              type="button"
              onClick={() => setSelectedPlatform('macos')}
              className={`flex flex-1 w-full flex-col justify-between rounded-xl border p-4 text-left transition ${
                selectedPlatform === 'macos'
                  ? 'border-[#c3ed9b]/70 bg-[#c3ed9b]/[0.10] shadow-[0_0_28px_rgba(195,237,155,0.12)]'
                  : 'border-[#2b302c] bg-[#191c1a] hover:border-[#3e4740]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-200/10 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                    <ShieldAlert className="h-3 w-3" />
                    Apple Silicon &amp; Intel
                  </span>
                  {selectedPlatform === 'macos' && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c3ed9b]" />
                  )}
                </div>
                <h2 className="mt-3 text-base font-bold text-[#e8ece8]">
                  macOS Disk Image (.dmg)
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#9ba69e]">
                  Unnotarized app. Step-by-step Gatekeeper approval &amp; macOS permissions.
                </p>
              </div>
              <p className="mt-3 text-[11px] font-semibold text-[#c3ed9b]">
                {selectedPlatform === 'macos' ? 'Viewing guide below' : 'View Mac guide →'}
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Active Guide Content */}
      <div id="guide-walkthrough" className="scroll-mt-24 space-y-6">
        {/* ======================================================= */}
        {/* WINDOWS OPTION 1: MICROSOFT STORE                       */}
        {/* ======================================================= */}
        {selectedPlatform === 'windows-store' && (
          <div className="space-y-6">
            <GuideFlowDiagram steps={windowsStoreFlow} />

            {/* Why this option has no warning */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#c3ed9b]/30 bg-[#c3ed9b]/[0.06] p-5 sm:grid-cols-2 sm:p-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#c3ed9b]">
                  Why choose the Microsoft Store?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#e8ece8]">
                  The Microsoft Store packages and signs Preelock automatically, so Windows
                  trusts it right away with <span className="font-bold text-[#c3ed9b]">zero SmartScreen warnings</span>.
                </p>
              </div>
              <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#2b302c] bg-[#141715] p-4 text-xs text-[#9ba69e]">
                <p>
                  Prefer a standalone offline installer instead? Switch to{' '}
                  <button
                    type="button"
                    onClick={() => setSelectedPlatform('windows-exe')}
                    className="font-semibold text-[#c3ed9b] hover:underline"
                  >
                    Windows Option 2: Direct Installer (.exe)
                  </button>
                  .
                </p>
                <a
                  href={MICROSOFT_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#c3ed9b] px-4 py-2 text-xs font-bold text-[#172213] transition hover:brightness-105"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Microsoft Store
                </a>
              </div>
            </div>

            <StepRow
              stepNumber="01"
              title="Install Preelock from the Microsoft Store"
              badge="No warning prompt"
              diagram={<WindowsStoreDiagram />}
            >
              <p>
                Click <strong className="text-[#e8ece8]">Open Microsoft Store</strong> above (or open
                the Microsoft Store app on Windows 10 / 11 and search for{' '}
                <strong className="text-[#e8ece8]">Preelock</strong>).
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Click <strong className="text-[#e8ece8]">Get</strong> (or <strong className="text-[#e8ece8]">Install</strong>).</li>
                <li>Windows verifies, installs, and keeps Preelock updated automatically.</li>
                <li>Once complete, click <strong className="text-[#e8ece8]">Open</strong> or launch Preelock from your Start Menu.</li>
              </ul>
            </StepRow>

            <StepRow
              stepNumber="02"
              title="Allow Preelock to run in your apps & browsers"
              badge="Browser & focus setup"
              diagram={<WindowsPermissionsDiagram />}
            >
              <p>
                On first launch, Preelock guides you through quick local-first setup so focus
                timers and website rules work smoothly:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong className="text-[#e8ece8]">In-app activity consent:</strong> Review and
                  enable optional screen-time summaries if desired (all records stay on your PC in SQLite).
                </li>
                <li>
                  <strong className="text-[#e8ece8]">Windows Firewall (if prompted):</strong> Click{' '}
                  <strong className="text-[#e8ece8]">Allow</strong> so the browser extension can talk
                  to Preelock locally on <code className="rounded bg-[#191c1a] px-1.5 py-0.5 text-xs text-[#e8ece8]">127.0.0.1</code>.
                </li>
                <li>
                  <strong className="text-[#e8ece8]">Chrome / Edge / Brave blocking:</strong> Install{' '}
                  <strong className="text-[#e8ece8]">Preelock Focus</strong> from the Chrome Web Store,
                  then open <strong className="text-[#e8ece8]">Preelock → Connections</strong> to pair your profile.
                </li>
              </ul>
              <div className="pt-2">
                <a
                  href={CHROME_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2b302c] bg-[#191c1a] px-4 py-2.5 text-xs font-bold text-[#e8ece8] transition hover:border-[#c3ed9b]/50 hover:text-[#c3ed9b]"
                >
                  <ChromeIcon className="h-4 w-4 text-[#c3ed9b]" />
                  <span>Open Chrome Web Store Extension</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </StepRow>
          </div>
        )}

        {/* ======================================================= */}
        {/* WINDOWS OPTION 2: DIRECT .EXE INSTALLER                 */}
        {/* ======================================================= */}
        {selectedPlatform === 'windows-exe' && (
          <div className="space-y-6">
            <GuideFlowDiagram steps={windowsExeFlow} />

            {/* Honest Why-It-Warns Explainer */}
            <div className="grid grid-cols-1 gap-5 rounded-2xl border border-amber-200/20 bg-amber-100/[0.04] p-5 sm:grid-cols-2 sm:p-6">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200">
                  <ShieldAlert className="h-4 w-4" />
                  Why Windows shows a warning
                </p>
                <p className="text-sm leading-relaxed text-[#e8ece8]">
                  Preelock is free and does not yet use a paid Microsoft Authenticode signing
                  certificate. Windows SmartScreen automatically flags{' '}
                  <span className="font-semibold text-amber-200">every new unsigned .exe</span> as an
                  &ldquo;unrecognized app&rdquo; — even when the file is completely clean.
                </p>
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#2b302c] bg-[#141715] p-4 text-xs">
                <div className="space-y-1.5 text-[#9ba69e]">
                  <p>
                    <span className="font-bold text-[#c3ed9b]">Do:</span> Approve only{' '}
                    <code className="text-[#e8ece8]">Preelock-Windows-Setup.exe</code> using{' '}
                    <span className="font-semibold text-[#e8ece8]">More info → Run anyway</span>.
                  </p>
                  <p>
                    <span className="font-bold text-red-300">Don&apos;t:</span> Never disable SmartScreen,
                    Windows Defender, or your antivirus globally.
                  </p>
                </div>
                <p className="border-t border-[#2b302c] pt-2 text-[11px] text-[#8f9b91]">
                  Want zero prompts? Try{' '}
                  <button
                    type="button"
                    onClick={() => setSelectedPlatform('windows-store')}
                    className="font-semibold text-[#c3ed9b] hover:underline"
                  >
                    Windows Option 1: Microsoft Store
                  </button>
                  .
                </p>
              </div>
            </div>

            {/* Step 1 */}
            <StepRow
              stepNumber="01"
              title="Download the official .exe (and keep it if your browser asks)"
              badge="64-bit Windows Setup"
              diagram={<WindowsDownloadKeepDiagram />}
            >
              <p>
                Download <code className="rounded bg-[#191c1a] px-1.5 py-0.5 text-xs text-[#e8ece8]">Preelock-Windows-Setup.exe</code> directly from Preelock.
              </p>
              <p>
                If Microsoft Edge or Chrome shows a download warning saying it{' '}
                <em>&ldquo;isn&apos;t commonly downloaded&rdquo;</em>, hover over the item in your
                downloads list, click <strong className="text-[#e8ece8]">··· (More actions)</strong> →{' '}
                <strong className="text-[#e8ece8]">Keep</strong> →{' '}
                <strong className="text-[#e8ece8]">Show more</strong> →{' '}
                <strong className="text-[#c3ed9b]">Keep anyway</strong>.
              </p>
              <div className="pt-2">
                <a
                  href="/downloads/Preelock-Windows-Setup.exe"
                  download="Preelock-Windows-Setup.exe"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#c3ed9b] px-4 py-2.5 text-xs font-bold text-[#172213] transition hover:brightness-105"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  Download Preelock-Windows-Setup.exe
                </a>
              </div>
            </StepRow>

            {/* Step 2 */}
            <StepRow
              stepNumber="02"
              title='Accept the Windows SmartScreen prompt ("More info" → "Run anyway")'
              badge="Important Trust Step"
              badgeTone="amber"
              diagram={<WindowsSmartScreenDiagram />}
            >
              <p>
                Double-click <code className="rounded bg-[#191c1a] px-1.5 py-0.5 text-xs text-[#e8ece8]">Preelock-Windows-Setup.exe</code>.
                Windows will open a blue window titled <strong className="text-[#e8ece8]">&ldquo;Windows protected your PC&rdquo;</strong>.
                By default, Windows hides the run button until you expand details:
              </p>
              <ol className="list-decimal space-y-2 pl-5">
                <li>
                  Click the underlined{' '}
                  <strong className="text-[#c3ed9b]">More info</strong> link right under the message.
                </li>
                <li>
                  Confirm the app name reads{' '}
                  <code className="rounded bg-[#191c1a] px-1.5 py-0.5 text-xs text-[#e8ece8]">Preelock-Windows-Setup.exe</code>.
                </li>
                <li>
                  Click the newly revealed{' '}
                  <strong className="text-[#c3ed9b]">Run anyway</strong> button to tell Windows you trust this installer.
                </li>
              </ol>
            </StepRow>

            {/* Step 3 */}
            <StepRow
              stepNumber="03"
              title="Approve the setup prompt & tell Windows Security it is safe"
              badge="Finish installation"
              diagram={<WindowsUacSecurityDiagram />}
            >
              <p>
                After clicking <strong className="text-[#e8ece8]">Run anyway</strong>, Windows may
                ask for User Account Control permission to install Preelock:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  Click <strong className="text-[#c3ed9b]">Yes</strong> on the{' '}
                  <em>&ldquo;Do you want to allow this app from an unknown publisher...&rdquo;</em> dialog.
                </li>
                <li>
                  Follow the installer steps. Preelock uses Microsoft Edge WebView2 (already built
                  into Windows 11 and most Windows 10 PCs; if missing, the installer fetches it).
                </li>
                <li>
                  If Windows Security ever pauses Preelock later, open{' '}
                  <strong className="text-[#e8ece8]">Windows Security → Protection history</strong>{' '}
                  and choose <strong className="text-[#c3ed9b]">Allow on device</strong> for Preelock only.
                </li>
              </ul>
            </StepRow>

            {/* Step 4 */}
            <StepRow
              stepNumber="04"
              title="Allow Preelock to work with your apps & browsers"
              badge="Ready to focus"
              diagram={<WindowsPermissionsDiagram />}
            >
              <p>
                Open <strong className="text-[#e8ece8]">Preelock</strong> from your Start Menu and
                complete the quick in-app setup so boundaries and website rules work cleanly:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong className="text-[#e8ece8]">Background &amp; startup access:</strong> Allow
                  Preelock to run in the background so scheduled blocks and active focus timers stay reliable.
                </li>
                <li>
                  <strong className="text-[#e8ece8]">Local activity consent:</strong> Toggle on the
                  optional screen-time tracking inside Preelock if you want local summaries (stored in SQLite on your PC).
                </li>
                <li>
                  <strong className="text-[#e8ece8]">Connect Chrome / Edge / Brave:</strong> Install the{' '}
                  <strong className="text-[#e8ece8]">Preelock Focus</strong> extension from Chrome Web Store,
                  open <strong className="text-[#e8ece8]">Preelock → Connections</strong>, and pair your browser profile.
                </li>
              </ul>
              <div className="pt-2">
                <a
                  href={CHROME_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2b302c] bg-[#191c1a] px-4 py-2.5 text-xs font-bold text-[#e8ece8] transition hover:border-[#c3ed9b]/50 hover:text-[#c3ed9b]"
                >
                  <ChromeIcon className="h-4 w-4 text-[#c3ed9b]" />
                  <span>Open Chrome Web Store Extension</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </StepRow>
          </div>
        )}

        {/* ======================================================= */}
        {/* MACOS (.DMG APPLE SILICON & INTEL)                      */}
        {/* ======================================================= */}
        {selectedPlatform === 'macos' && (
          <div className="space-y-6">
            <GuideFlowDiagram steps={macOsFlow} />

            {/* Honest Why-It-Warns Explainer */}
            <div className="grid grid-cols-1 gap-5 rounded-2xl border border-amber-200/20 bg-amber-100/[0.04] p-5 sm:grid-cols-2 sm:p-6">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-200">
                  <ShieldAlert className="h-4 w-4" />
                  Why macOS shows a security warning
                </p>
                <p className="text-sm leading-relaxed text-[#e8ece8]">
                  Apple charges an annual developer fee to notarize apps. Because Preelock is free
                  and unnotarized, macOS Gatekeeper says{' '}
                  <span className="font-semibold text-amber-200">&ldquo;Apple could not verify Preelock&rdquo;</span>{' '}
                  on the very first launch.
                </p>
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#2b302c] bg-[#141715] p-4 text-xs">
                <div className="space-y-1.5 text-[#9ba69e]">
                  <p>
                    <span className="font-bold text-[#c3ed9b]">Do:</span> Approve Preelock once via{' '}
                    <span className="font-semibold text-[#e8ece8]">System Settings → Privacy &amp; Security → Open Anyway</span>.
                    Works on macOS Sequoia, Sonoma, Ventura, and Monterey.
                  </p>
                  <p>
                    <span className="font-bold text-red-300">Don&apos;t:</span> Never click{' '}
                    <em>Move to Trash</em>, and never disable Gatekeeper globally.
                  </p>
                </div>
              </div>
            </div>

            {/* Step 1 */}
            <StepRow
              stepNumber="01"
              title="Download the .dmg & drag Preelock into Applications"
              badge="Apple Silicon & Intel"
              diagram={<MacDmgDragDiagram />}
            >
              <p>
                Download the build for your Mac (<strong className="text-[#e8ece8]">Apple Silicon</strong> for
                M1–M5 Macs, or <strong className="text-[#e8ece8]">Intel</strong>). Double-click the{' '}
                <code className="rounded bg-[#191c1a] px-1.5 py-0.5 text-xs text-[#e8ece8]">.dmg</code> file.
              </p>
              <ol className="list-decimal space-y-1.5 pl-5">
                <li>Drag <strong className="text-[#e8ece8]">Preelock.app</strong> onto the <strong className="text-[#e8ece8]">Applications</strong> folder icon.</li>
                <li>Eject the disk image in Finder.</li>
                <li>Open <strong className="text-[#e8ece8]">Applications</strong> and double-click <strong className="text-[#e8ece8]">Preelock</strong> to trigger the first-run registration.</li>
              </ol>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href="/downloads/Preelock-macOS-Apple-Silicon.dmg"
                  download="Preelock-macOS-Apple-Silicon.dmg"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#c3ed9b] px-4 py-2.5 text-xs font-bold text-[#172213] transition hover:brightness-105"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  Apple Silicon (.dmg)
                </a>
                <a
                  href="/downloads/Preelock-macOS-Intel.dmg"
                  download="Preelock-macOS-Intel.dmg"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2b302c] bg-[#191c1a] px-4 py-2.5 text-xs font-bold text-[#e8ece8] transition hover:border-[#c3ed9b]/50 hover:text-[#c3ed9b]"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  Intel Mac (.dmg)
                </a>
              </div>
            </StepRow>

            {/* Step 2 */}
            <StepRow
              stepNumber="02"
              title='Dismiss the first warning — click "Done" (NOT "Move to Trash")'
              badge="Important Gatekeeper Step"
              badgeTone="amber"
              diagram={<MacGatekeeperAlertDiagram />}
            >
              <p>
                When you open Preelock for the first time, macOS stops it and displays{' '}
                <strong className="text-[#e8ece8]">&ldquo;Preelock&rdquo; Not Opened</strong> (or{' '}
                <em>&ldquo;developer cannot be verified&rdquo;</em>).
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  Click <strong className="text-[#c3ed9b]">Done</strong> (or <strong className="text-[#c3ed9b]">OK</strong> on older macOS).
                </li>
                <li>
                  <strong className="text-red-300">Do not click &ldquo;Move to Trash&rdquo;.</strong> Clicking{' '}
                  <strong className="text-[#e8ece8]">Done</strong> tells macOS to show the{' '}
                  <em>Open Anyway</em> option in System Settings.
                </li>
              </ul>
            </StepRow>

            {/* Step 3 */}
            <StepRow
              stepNumber="03"
              title='Tell macOS you trust Preelock ("Open Anyway")'
              badge="One-time approval"
              diagram={<MacPrivacySecurityDiagram />}
            >
              <p>
                Now tell macOS that you trust Preelock (works on macOS Sequoia 15+ as well as Sonoma,
                Ventura, and Monterey):
              </p>
              <ol className="list-decimal space-y-2 pl-5">
                <li>
                  Open <strong className="text-[#e8ece8]"> → System Settings</strong> and select{' '}
                  <strong className="text-[#e8ece8]">Privacy &amp; Security</strong> in the sidebar.
                </li>
                <li>
                  Scroll down to the <strong className="text-[#e8ece8]">Security</strong> section where it
                  reads <em>&ldquo;Preelock&rdquo; was blocked to protect your Mac</em>.
                </li>
                <li>
                  Click <strong className="text-[#c3ed9b]">Open Anyway</strong>, verify with{' '}
                  <strong className="text-[#e8ece8]">Touch ID or your Mac password</strong>, and click{' '}
                  <strong className="text-[#c3ed9b]">Open Anyway</strong> once more to launch.
                </li>
              </ol>
              <p className="text-xs text-[#8f9b91]">
                After this one-time confirmation, Preelock opens normally every time without any warning.
              </p>
            </StepRow>

            {/* Step 4 */}
            <StepRow
              stepNumber="04"
              title="Allow Preelock to integrate with your Mac apps & browsers"
              badge="App & Browser Permissions"
              diagram={<MacAppPermissionsDiagram />}
            >
              <p>
                Once Preelock opens, allow the permissions it requests so it can monitor active apps,
                apply Safari website controls, and keep focus rules working:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong className="text-[#e8ece8]">Accessibility:</strong> Toggle{' '}
                  <strong className="text-[#c3ed9b]">Preelock ON</strong> in{' '}
                  <em>System Settings → Privacy &amp; Security → Accessibility</em> when prompted.
                </li>
                <li>
                  <strong className="text-[#e8ece8]">Safari Website Controls (Automation):</strong> Click{' '}
                  <strong className="text-[#c3ed9b]">Allow</strong> when macOS asks if Preelock can
                  control Safari (built directly into the Mac app — no Safari extension needed).
                </li>
                <li>
                  <strong className="text-[#e8ece8]">Chrome / Brave / Edge / Arc:</strong> Install{' '}
                  <strong className="text-[#e8ece8]">Preelock Focus</strong> from the Chrome Web Store,
                  then pair your browser profile under <strong className="text-[#e8ece8]">Preelock → Connections</strong>.
                </li>
              </ul>
              <div className="pt-2">
                <a
                  href={CHROME_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2b302c] bg-[#191c1a] px-4 py-2.5 text-xs font-bold text-[#e8ece8] transition hover:border-[#c3ed9b]/50 hover:text-[#c3ed9b]"
                >
                  <ChromeIcon className="h-4 w-4 text-[#c3ed9b]" />
                  <span>Open Chrome Web Store Extension</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </StepRow>
          </div>
        )}
      </div>

      {/* Troubleshooting Strip */}
      <section className="rounded-2xl border border-[#2b302c] bg-[#141715] p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#e8ece8]">Quick troubleshooting</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              q: 'I clicked "Don\'t run" on Windows SmartScreen',
              a: 'Just double-click Preelock-Windows-Setup.exe again, click "More info", and then click "Run anyway" — or use Option 1 (Microsoft Store).',
            },
            {
              q: 'I don\'t see "Open Anyway" in Mac System Settings',
              a: 'Make sure you dragged Preelock into Applications first, tried opening it from Applications, clicked "Done" on the alert, and scrolled to the bottom of Privacy & Security.',
            },
            {
              q: 'My school or work computer blocks the installer',
              a: 'Organization-managed devices restrict unsigned software via IT policy. Try the Microsoft Store on Windows or contact your IT administrator.',
            },
          ].map((item) => (
            <div
              key={item.q}
              className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-4"
            >
              <h3 className="text-xs font-bold text-[#e8ece8]">{item.q}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9ba69e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Switcher & Navigation Bar */}
      <section className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          <button
            type="button"
            onClick={() => setCurrentPage('download')}
            className="group inline-flex items-center gap-2 rounded-xl border border-[#2b302c] bg-[#141715] px-4 py-2.5 text-xs font-bold text-[#e8ece8] transition hover:border-[#c3ed9b]/50 hover:text-[#c3ed9b]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Downloads
          </button>

          {selectedPlatform !== 'windows-store' && (
            <button
              type="button"
              onClick={() => scrollTopAndSelect('windows-store')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2b302c] bg-[#141715] px-3.5 py-2.5 text-xs font-semibold text-[#9ba69e] transition hover:border-[#c3ed9b]/40 hover:text-[#e8ece8]"
            >
              <span>Microsoft Store guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}

          {selectedPlatform !== 'windows-exe' && (
            <button
              type="button"
              onClick={() => scrollTopAndSelect('windows-exe')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2b302c] bg-[#141715] px-3.5 py-2.5 text-xs font-semibold text-[#9ba69e] transition hover:border-[#c3ed9b]/40 hover:text-[#e8ece8]"
            >
              <span>Windows .exe guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}

          {selectedPlatform !== 'macos' && (
            <button
              type="button"
              onClick={() => scrollTopAndSelect('macos')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#2b302c] bg-[#141715] px-3.5 py-2.5 text-xs font-semibold text-[#9ba69e] transition hover:border-[#c3ed9b]/40 hover:text-[#e8ece8]"
            >
              <span>macOS .dmg guide</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setCurrentPage('contact')}
          className="rounded-xl bg-[#c3ed9b] px-5 py-2.5 text-xs font-bold text-[#172213] transition hover:brightness-105"
        >
          Still need help? Contact Preelock
        </button>
      </section>
    </div>
  );
};
