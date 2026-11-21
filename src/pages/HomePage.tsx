import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import {
  Download,
  Shield,
  Clock,
  Ban,
  Lock,
  Zap,
  EyeOff,
  Database,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Play,
  ArrowRight,
  ExternalLink,
  Cpu,
  Flame,
} from 'lucide-react';
import { AppleIcon, WindowsIcon, ChromeIcon } from '../components/Icons';

interface HomePageProps {
  setCurrentPage: (page: Page) => void;
  onSelectDownloadPlatform?: (platformId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentPage,
  onSelectDownloadPlatform,
}) => {
  // OS Detection
  const [detectedOS, setDetectedOS] = useState<'mac-silicon' | 'windows' | 'mac-intel'>('mac-silicon');
  const [mockupTab, setMockupTab] = useState<'sessions' | 'blocker' | 'analytics' | 'adult'>('sessions');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    if (userAgent.includes('win')) {
      setDetectedOS('windows');
    } else if (userAgent.includes('mac')) {
      setDetectedOS('mac-silicon');
    }
  }, []);

  const handleDownloadClick = (platformId: string) => {
    if (onSelectDownloadPlatform) {
      onSelectDownloadPlatform(platformId);
    }
    setCurrentPage('download');
  };

  const faqs = [
    {
      q: 'Is Preelock truly 100% free and open-source?',
      a: 'Yes! Preelock is completely open-source under a permissive license. There are no subscription tiers, no hidden paywalls, no tracking scripts, and no user accounts required.',
    },
    {
      q: 'How does Preelock block websites on Safari without an extension?',
      a: 'On macOS, Preelock leverages direct system-level network filters for Safari, ensuring zero browser slowdown and zero extension requirement. For Chromium browsers (Chrome, Edge, Brave, Arc), the companion Preelock Focus extension provides seamless tab-level synchronization.',
    },
    {
      q: 'What is the difference between Apple Silicon and Intel Mac downloads?',
      a: 'Apple Silicon builds are compiled natively for ARM64 architecture (M1, M2, M3, M4 chips) for optimal battery efficiency and instant launch speeds. Intel Mac builds are compiled for x86_64 processors on older Macs.',
    },
    {
      q: 'What is Strict Focus Mode and how does it prevent bypassing?',
      a: 'Strict Mode enforces non-bypassable lock commitments. When activated, a 20-second activation countdown commits the session. Quitting the application or navigating away will not disable the block—the background daemon continues enforcing your rules until the timer expires.',
    },
    {
      q: 'Where is my screen time and focus data stored?',
      a: 'All data is stored exclusively in a local SQLite database directly on your computer (~/Library/Application Support/com.vystriq.desktop on macOS and %LOCALAPPDATA% on Windows). Zero bytes are transmitted to any remote cloud server.',
    },
    {
      q: 'How do I download for Chrome Extension and Microsoft Store?',
      a: 'You can install Preelock directly from the Microsoft Store for automated updates on Windows, or get the companion Preelock Focus extension from the Chrome Web Store on our Downloads page.',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Top Background Glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div 
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#c3ed9b]/20 to-[#101211] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>

      {/* ========================================================= */}
      {/* 1. HERO SECTION (Screen Forge Aesthetic)                  */}
      {/* ========================================================= */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 px-4 sm:px-6 lg:px-8 text-center">
        <div className="mx-auto max-w-4xl space-y-6">
          
          {/* Release Tag Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2b302c] bg-[#191c1a]/80 px-3.5 py-1 text-xs font-medium text-[#9ba69e] backdrop-blur transition hover:border-[#c3ed9b]/40">
            <span className="flex h-2 w-2 rounded-full bg-[#c3ed9b] animate-pulse"></span>
            <span className="text-[#e8ece8]">Preelock v0.5.4 Released</span>
            <span className="text-[#2b302c]">•</span>
            <span className="text-[#c3ed9b]">Local-First Focus & Anti-Distraction</span>
          </div>

          {/* Screen Forge-style Giant Bold Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#e8ece8] leading-[1.08]">
            The focus & screen time app built for indie builders who ship fast
          </h1>

          {/* Subtitle */}
          <p className="mx-auto max-w-2xl text-base sm:text-lg md:text-xl text-[#9ba69e] leading-relaxed font-normal">
            Hardcore app & website blocking, Pomodoro focus sessions, and private screen time metrics.
            All in one free desktop app.{' '}
            <span className="font-semibold text-[#e8ece8]">
              Free for commercial use, no account, no cloud, no telemetry.
            </span>
          </p>

          {/* Screen Forge-style OS Quick-Download Widget Card */}
          <div className="pt-4 flex flex-col items-center">
            <div className="inline-flex items-center justify-between gap-4 sm:gap-8 rounded-2xl border border-[#2b302c] bg-[#191c1a] p-3 sm:p-4 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur transition hover:border-[#3e4740]">
              
              {/* Platform Info */}
              <div className="flex items-center gap-3 text-left pl-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#242a25] border border-[#2b302c] text-[#c3ed9b]">
                  {detectedOS.includes('mac') ? (
                    <AppleIcon className="h-6 w-6" />
                  ) : (
                    <WindowsIcon className="h-6 w-6" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-[#e8ece8]">
                      {detectedOS === 'windows' ? 'Windows 10 / 11' : 'macOS'}
                    </span>
                    <span className="rounded bg-[#2b302c] px-1.5 py-0.5 text-[10px] font-semibold text-[#c3ed9b]">
                      v0.5.4
                    </span>
                  </div>
                  <p className="text-xs text-[#9ba69e]">
                    {detectedOS === 'mac-silicon'
                      ? 'Apple Silicon (arm64) • macOS 12+'
                      : detectedOS === 'mac-intel'
                      ? 'Intel (x86_64) • macOS 12+'
                      : '64-bit Installer (.exe)'}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleDownloadClick(detectedOS)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#c3ed9b] px-5 py-3 text-sm font-bold text-[#172213] shadow-[0_0_24px_rgba(195,237,155,0.25)] hover:brightness-105 active:translate-y-px transition"
              >
                <span>Download</span>
                <Download className="h-4 w-4" />
              </button>
            </div>

            {/* Sub-links for other platforms */}
            <div className="pt-3 text-xs text-[#9ba69e] flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span>Not on {detectedOS.includes('mac') ? 'macOS' : 'Windows'}?</span>
              <button
                onClick={() => setCurrentPage('download')}
                className="font-medium text-[#c3ed9b] hover:underline inline-flex items-center gap-1"
              >
                <span>See Apple Silicon, Intel Mac, Windows, Chrome Extension & Microsoft Store</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* 2. HERO APP SHOWCASE WINDOW (Screen Forge Window Mockup)  */}
        {/* ========================================================= */}
        <div id="demo-preview" className="mx-auto mt-12 sm:mt-16 max-w-5xl">
          <div className="relative rounded-2xl border border-[#2b302c] bg-[#141715] p-2 sm:p-3 shadow-[0_20px_70px_rgba(0,0,0,0.8)] overflow-hidden">
            
            {/* macOS Window Title Bar */}
            <div className="flex h-10 items-center justify-between px-3 border-b border-[#2b302c] bg-[#191c1a]/90 rounded-t-xl">
              {/* Traffic Lights */}
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f56] inline-block"></span>
                <span className="h-3 w-3 rounded-full bg-[#ffbd2e] inline-block"></span>
                <span className="h-3 w-3 rounded-full bg-[#27c93f] inline-block"></span>
              </div>

              {/* Title / Status */}
              <div className="flex items-center gap-2 text-xs font-medium text-[#9ba69e]">
                <Shield className="h-3.5 w-3.5 text-[#c3ed9b]" />
                <span className="text-[#e8ece8]">Preelock</span>
                <span className="text-[#2b302c]">|</span>
                <span>Active Protection & Focus</span>
              </div>

              {/* Window Controls Right Badge */}
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#c3ed9b]/15 px-2 py-0.5 text-[10px] font-semibold text-[#c3ed9b] border border-[#c3ed9b]/30">
                  Local-First Engine
                </span>
              </div>
            </div>

            {/* Feature Tabs Selector inside Window */}
            <div className="flex flex-wrap items-center justify-start gap-1 p-2 bg-[#101211]/90 border-b border-[#2b302c] text-xs">
              <button
                onClick={() => setMockupTab('sessions')}
                className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                  mockupTab === 'sessions'
                    ? 'bg-[#191c1a] text-[#c3ed9b] border border-[#2b302c]'
                    : 'text-[#9ba69e] hover:text-[#e8ece8]'
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                <span>Focus Sessions & Strict Locks</span>
              </button>

              <button
                onClick={() => setMockupTab('blocker')}
                className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                  mockupTab === 'blocker'
                    ? 'bg-[#191c1a] text-[#c3ed9b] border border-[#2b302c]'
                    : 'text-[#9ba69e] hover:text-[#e8ece8]'
                }`}
              >
                <Ban className="h-3.5 w-3.5" />
                <span>Desktop & Web Blocker</span>
              </button>

              <button
                onClick={() => setMockupTab('analytics')}
                className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                  mockupTab === 'analytics'
                    ? 'bg-[#191c1a] text-[#c3ed9b] border border-[#2b302c]'
                    : 'text-[#9ba69e] hover:text-[#e8ece8]'
                }`}
              >
                <Database className="h-3.5 w-3.5" />
                <span>Local Screen Time Analytics</span>
              </button>

              <button
                onClick={() => setMockupTab('adult')}
                className={`px-3 py-1.5 rounded-lg font-medium transition flex items-center gap-1.5 ${
                  mockupTab === 'adult'
                    ? 'bg-[#191c1a] text-[#c3ed9b] border border-[#2b302c]'
                    : 'text-[#9ba69e] hover:text-[#e8ece8]'
                }`}
              >
                <Shield className="h-3.5 w-3.5" />
                <span>50k+ Adult Domain Filter</span>
              </button>
            </div>

            {/* Window Content Display */}
            <div className="relative bg-[#101211] p-4 sm:p-6 rounded-b-xl overflow-hidden min-h-[420px] flex flex-col justify-center">
              
              {mockupTab === 'sessions' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center text-left">
                  {/* Left: Timer Simulation */}
                  <div className="md:col-span-5 bg-[#191c1a] border border-[#2b302c] rounded-2xl p-6 text-center space-y-4">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#c3ed9b]/10 px-2.5 py-1 text-xs font-semibold text-[#c3ed9b] border border-[#c3ed9b]/20">
                      <Flame className="h-3.5 w-3.5 text-[#c3ed9b]" />
                      <span>Deep Focus Mode Active</span>
                    </div>

                    {/* Circular Timer Ring representation */}
                    <div className="relative mx-auto flex h-36 w-36 items-center justify-center rounded-full border-4 border-[#2b302c] border-t-[#c3ed9b] border-r-[#c3ed9b] shadow-[0_0_30px_rgba(195,237,155,0.15)]">
                      <div className="text-center">
                        <div className="text-3xl font-extrabold tracking-tight text-[#e8ece8] font-mono">
                          24:38
                        </div>
                        <div className="text-[11px] font-medium text-[#9ba69e]">Pomodoro Cycle 1 of 4</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <span className="rounded-lg bg-[#242a25] px-3 py-1 text-xs text-[#9ba69e] border border-[#2b302c]">
                        Strict Lock Engaged
                      </span>
                      <span className="rounded-lg bg-[#242a25] px-3 py-1 text-xs text-[#c3ed9b] border border-[#2b302c]">
                        12 Distractions Blocked
                      </span>
                    </div>
                  </div>

                  {/* Right: Actual App Screenshot or UI Details */}
                  <div className="md:col-span-7 space-y-4">
                    <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-4 overflow-hidden relative group">
                      <img 
                        src="/assets/app-preview.png" 
                        alt="Preelock Desktop Application Dashboard" 
                        className="w-full h-auto rounded-lg object-cover max-h-[340px] shadow-lg transition duration-300 group-hover:scale-[1.01]"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                      <div className="pt-3 flex items-center justify-between text-xs text-[#9ba69e]">
                        <span>Full macOS & Windows native UI</span>
                        <span className="text-[#c3ed9b] font-medium">Zero Telemetry • SQLite Powered</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {mockupTab === 'blocker' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  {/* Apps Blocked Card */}
                  <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#2b302c] pb-3">
                      <div className="flex items-center gap-2">
                        <Ban className="h-4 w-4 text-[#ff5f56]" />
                        <h4 className="text-sm font-bold text-[#e8ece8]">Blocked Desktop Apps</h4>
                      </div>
                      <span className="text-xs text-[#c3ed9b] font-mono">Enforced System-Wide</span>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { name: 'Discord', status: 'Blocked during session', attempts: '4 attempts stopped' },
                        { name: 'Steam', status: 'Hard limit 30m reached', attempts: 'Launch intercepted' },
                        { name: 'Telegram Desktop', status: 'Blocked', attempts: 'Process suspended' },
                        { name: 'Slack (Social channels)', status: 'Filtered', attempts: 'Active' },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between rounded-lg bg-[#141715] p-2.5 border border-[#2b302c]/60">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-2 w-2 rounded-full bg-[#ff5f56]"></span>
                            <span className="text-xs font-semibold text-[#e8ece8]">{item.name}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-[11px] text-[#9ba69e]">{item.status}</div>
                            <div className="text-[10px] text-[#c3ed9b] font-mono">{item.attempts}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Websites Blocked Card */}
                  <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-[#2b302c] pb-3">
                      <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4 text-[#c3ed9b]" />
                        <h4 className="text-sm font-bold text-[#e8ece8]">Browser Enforcement</h4>
                      </div>
                      <span className="text-xs text-[#9ba69e]">Safari Native + Chrome Extension</span>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { domain: 'twitter.com / x.com', mode: 'Redirected to Focus Screen' },
                        { domain: 'youtube.com (Shorts & Feed)', mode: 'Hard blocked in all browsers' },
                        { domain: 'reddit.com', mode: 'Filtered with 20s activation hold' },
                        { domain: 'instagram.com', mode: 'Zero bypass allowance' },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between rounded-lg bg-[#141715] p-2.5 border border-[#2b302c]/60">
                          <div className="flex items-center gap-2">
                            <Ban className="h-3.5 w-3.5 text-[#ff5f56]" />
                            <span className="text-xs font-mono text-[#e8ece8]">{item.domain}</span>
                          </div>
                          <span className="text-[11px] text-[#c3ed9b]">{item.mode}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {mockupTab === 'analytics' && (
                <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-6 text-left space-y-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-[#2b302c] pb-4">
                    <div>
                      <h4 className="text-base font-bold text-[#e8ece8]">Local Screen Time & Productivity Insights</h4>
                      <p className="text-xs text-[#9ba69e]">Aggregated on-device with SQLite. Never leaves your hardware.</p>
                    </div>
                    <span className="rounded-full bg-[#c3ed9b]/15 px-3 py-1 text-xs font-semibold text-[#c3ed9b] border border-[#c3ed9b]/30">
                      Productivity Score: 94%
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                    <div className="rounded-lg bg-[#141715] p-3 border border-[#2b302c]">
                      <div className="text-2xl font-extrabold text-[#c3ed9b] font-mono">5h 42m</div>
                      <div className="text-[11px] text-[#9ba69e] mt-1">Deep Work Time</div>
                    </div>
                    <div className="rounded-lg bg-[#141715] p-3 border border-[#2b302c]">
                      <div className="text-2xl font-extrabold text-[#e8ece8] font-mono">18m</div>
                      <div className="text-[11px] text-[#9ba69e] mt-1">Distraction Time (-84%)</div>
                    </div>
                    <div className="rounded-lg bg-[#141715] p-3 border border-[#2b302c]">
                      <div className="text-2xl font-extrabold text-[#c3ed9b] font-mono">37</div>
                      <div className="text-[11px] text-[#9ba69e] mt-1">Distractions Blocked</div>
                    </div>
                    <div className="rounded-lg bg-[#141715] p-3 border border-[#2b302c]">
                      <div className="text-2xl font-extrabold text-[#e8ece8] font-mono">0 KB</div>
                      <div className="text-[11px] text-[#9ba69e] mt-1">Data Sent to Cloud</div>
                    </div>
                  </div>
                </div>
              )}

              {mockupTab === 'adult' && (
                <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-6 text-left space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c3ed9b]/10 text-[#c3ed9b] border border-[#c3ed9b]/20">
                      <Shield className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#e8ece8]">System-Wide 50,000+ Adult Domain Blocker</h4>
                      <p className="text-xs text-[#9ba69e]">Embedded list compiled directly into the binary with zero DNS latency.</p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#141715] p-4 border border-[#2b302c] space-y-2 text-xs text-[#9ba69e] leading-relaxed">
                    <p className="text-[#e8ece8] font-medium">
                      Unlike cloud-based DNS blockers that route all your personal browsing through external servers or slow down your connection:
                    </p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Preelock embeds an offline bloom filter and lookup database directly in native Rust.</li>
                      <li>Filters across Safari, Chrome, Edge, Brave, and Arc simultaneously.</li>
                      <li>Zero external network queries, 100% offline security, zero tracking logs.</li>
                    </ul>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. VIDEO / MEDIA SHOWCASE SECTION (Specially reserved for user assets)   */}
      {/* ========================================================================= */}
      <section className="relative py-16 md:py-24 border-y border-[#2b302c] bg-[#141715]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#c3ed9b]/10 px-3 py-1 text-xs font-semibold text-[#c3ed9b] border border-[#c3ed9b]/25">
              <Play className="h-3 w-3 fill-[#c3ed9b]" />
              <span>Video & Media Walkthrough</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#e8ece8] tracking-tight">
              See Preelock in Action
            </h2>
            <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#9ba69e]">
              Watch how Preelock effortlessly locks down distractions and keeps your workflow uninterrupted.
            </p>
          </div>

          {/* Interactive Media Container / Placeholder */}
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#2b302c] bg-[#191c1a] shadow-2xl group">
            <div className="relative aspect-video w-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#191c1a] to-[#101211]">
              
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <img 
                  src="/assets/app-preview.png" 
                  alt="Preelock Video Backdrop" 
                  className="w-full h-full object-cover blur-sm"
                />
              </div>

              {/* Play Button Trigger */}
              <button 
                onClick={() => setVideoModalOpen(true)}
                className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#c3ed9b] text-[#172213] shadow-[0_0_40px_rgba(195,237,155,0.4)] transition transform group-hover:scale-110 active:scale-95"
                title="Play Demo Video"
              >
                <Play className="h-8 w-8 fill-[#172213] ml-1" />
              </button>

              <div className="relative z-10 mt-6 text-center space-y-1">
                <h3 className="text-lg font-bold text-[#e8ece8]">Product Tour & Live Workflow</h3>
                <p className="text-xs text-[#9ba69e] max-w-md">
                  Click to preview demo walkthrough. Ready for your custom YouTube, Loom, or MP4 video upload!
                </p>
              </div>

              <div className="absolute bottom-3 right-3 rounded bg-[#2b302c]/80 backdrop-blur px-2.5 py-1 text-[11px] font-mono text-[#c3ed9b] border border-[#2b302c]">
                Ready for video embed
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Video Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-3xl rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2b302c] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Play className="h-4 w-4 text-[#c3ed9b]" />
                <h4 className="text-sm font-bold text-[#e8ece8]">Preelock Video Showcase</h4>
              </div>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="rounded-lg bg-[#242a25] px-2.5 py-1 text-xs text-[#9ba69e] hover:text-[#e8ece8]"
              >
                Close ✕
              </button>
            </div>
            <div className="aspect-video w-full rounded-xl bg-[#101211] border border-[#2b302c] flex flex-col items-center justify-center p-8 text-center space-y-3">
              <Play className="h-12 w-12 text-[#c3ed9b]" />
              <p className="text-sm font-semibold text-[#e8ece8]">
                Video slot configured and ready!
              </p>
              <p className="text-xs text-[#9ba69e] max-w-md">
                You can drop in your YouTube embed URL, Vimeo link, or local MP4 video here anytime.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. PLATFORMS & DOWNLOAD OPTIONS BAR (Quick Jump)          */}
      {/* ========================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-3 mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#e8ece8] tracking-tight">
            Available on All Your Devices
          </h2>
          <p className="text-sm text-[#9ba69e]">
            Choose your preferred platform or download the official store packages:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* 1. Mac Silicon */}
          <div 
            onClick={() => handleDownloadClick('mac-silicon')}
            className="cursor-pointer rounded-2xl border border-[#2b302c] bg-[#191c1a] p-5 text-left transition hover:border-[#c3ed9b]/50 hover:bg-[#212622] group"
          >
            <div className="flex items-center justify-between mb-3">
              <AppleIcon className="h-6 w-6 text-[#c3ed9b]" />
              <span className="rounded bg-[#c3ed9b]/15 px-2 py-0.5 text-[10px] font-bold text-[#c3ed9b]">
                Recommended
              </span>
            </div>
            <h3 className="text-sm font-bold text-[#e8ece8] group-hover:text-[#c3ed9b] transition">
              Mac Apple Silicon
            </h3>
            <p className="text-xs text-[#9ba69e] mt-1">M1 / M2 / M3 / M4 (arm64)</p>
            <div className="mt-4 flex items-center justify-between text-xs text-[#c3ed9b] font-medium">
              <span>Download .dmg</span>
              <Download className="h-3.5 w-3.5 group-hover:translate-y-0.5 transition" />
            </div>
          </div>

          {/* 2. Mac Intel */}
          <div 
            onClick={() => handleDownloadClick('mac-intel')}
            className="cursor-pointer rounded-2xl border border-[#2b302c] bg-[#191c1a] p-5 text-left transition hover:border-[#c3ed9b]/50 hover:bg-[#212622] group"
          >
            <div className="flex items-center justify-between mb-3">
              <AppleIcon className="h-6 w-6 text-[#9ba69e]" />
              <span className="rounded bg-[#2b302c] px-2 py-0.5 text-[10px] font-semibold text-[#9ba69e]">
                Intel x86_64
              </span>
            </div>
            <h3 className="text-sm font-bold text-[#e8ece8] group-hover:text-[#c3ed9b] transition">
              Mac Intel
            </h3>
            <p className="text-xs text-[#9ba69e] mt-1">Intel-based Mac computers</p>
            <div className="mt-4 flex items-center justify-between text-xs text-[#c3ed9b] font-medium">
              <span>Download .dmg</span>
              <Download className="h-3.5 w-3.5 group-hover:translate-y-0.5 transition" />
            </div>
          </div>

          {/* 3. Windows */}
          <div 
            onClick={() => handleDownloadClick('windows')}
            className="cursor-pointer rounded-2xl border border-[#2b302c] bg-[#191c1a] p-5 text-left transition hover:border-[#c3ed9b]/50 hover:bg-[#212622] group"
          >
            <div className="flex items-center justify-between mb-3">
              <WindowsIcon className="h-6 w-6 text-[#c3ed9b]" />
              <span className="rounded bg-[#2b302c] px-2 py-0.5 text-[10px] font-semibold text-[#c3ed9b]">
                Windows 10 / 11
              </span>
            </div>
            <h3 className="text-sm font-bold text-[#e8ece8] group-hover:text-[#c3ed9b] transition">
              Windows Installer
            </h3>
            <p className="text-xs text-[#9ba69e] mt-1">Standalone .exe installer</p>
            <div className="mt-4 flex items-center justify-between text-xs text-[#c3ed9b] font-medium">
              <span>Download .exe</span>
              <Download className="h-3.5 w-3.5 group-hover:translate-y-0.5 transition" />
            </div>
          </div>

          {/* 4. Chrome Extension */}
          <div 
            onClick={() => handleDownloadClick('chrome')}
            className="cursor-pointer rounded-2xl border border-[#2b302c] bg-[#191c1a] p-5 text-left transition hover:border-[#c3ed9b]/50 hover:bg-[#212622] group"
          >
            <div className="flex items-center justify-between mb-3">
              <ChromeIcon className="h-6 w-6 text-[#c3ed9b]" />
              <span className="rounded bg-[#2b302c] px-2 py-0.5 text-[10px] font-semibold text-[#9ba69e]">
                Browser
              </span>
            </div>
            <h3 className="text-sm font-bold text-[#e8ece8] group-hover:text-[#c3ed9b] transition">
              Chrome Extension
            </h3>
            <p className="text-xs text-[#9ba69e] mt-1">Chrome, Edge, Brave, Arc</p>
            <div className="mt-4 flex items-center justify-between text-xs text-[#c3ed9b] font-medium">
              <span>Get Extension</span>
              <ExternalLink className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition" />
            </div>
          </div>

          {/* 5. Microsoft Store */}
          <div 
            onClick={() => handleDownloadClick('ms-store')}
            className="cursor-pointer rounded-2xl border border-[#2b302c] bg-[#191c1a] p-5 text-left transition hover:border-[#c3ed9b]/50 hover:bg-[#212622] group"
          >
            <div className="flex items-center justify-between mb-3">
              <WindowsIcon className="h-6 w-6 text-[#c3ed9b]" />
              <span className="rounded bg-[#2b302c] px-2 py-0.5 text-[10px] font-semibold text-[#c3ed9b]">
                Verified MSIX
              </span>
            </div>
            <h3 className="text-sm font-bold text-[#e8ece8] group-hover:text-[#c3ed9b] transition">
              Microsoft Store
            </h3>
            <p className="text-xs text-[#9ba69e] mt-1">Store ID: 9NCZGZM843N5</p>
            <div className="mt-4 flex items-center justify-between text-xs text-[#c3ed9b] font-medium">
              <span>Get in Store</span>
              <ExternalLink className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition" />
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. CORE FEATURES GRID                                     */}
      {/* ========================================================= */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#c3ed9b]/10 px-3 py-1 text-xs font-semibold text-[#c3ed9b] border border-[#c3ed9b]/25">
            <Zap className="h-3.5 w-3.5 text-[#c3ed9b]" />
            <span>Supercharged Flow State</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#e8ece8] tracking-tight">
            Engineered to Make Distractions Impossible
          </h2>
          <p className="mx-auto max-w-2xl text-base text-[#9ba69e]">
            Most productivity apps can be bypassed with a single click. Preelock is designed with OS-level permanence and strict commitments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Feature 1 */}
          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-7 space-y-4 hover:border-[#c3ed9b]/40 transition group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#242a25] border border-[#2b302c] text-[#c3ed9b] group-hover:scale-105 transition">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-[#e8ece8]">Strict Non-Bypassable Locks</h3>
            <p className="text-sm text-[#9ba69e] leading-relaxed">
              When you activate a strict session, a 20-second activation countdown commits your focus. Force-quitting the app or closing windows will not stop the lock—your rules remain actively enforced.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-7 space-y-4 hover:border-[#c3ed9b]/40 transition group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#242a25] border border-[#2b302c] text-[#c3ed9b] group-hover:scale-105 transition">
              <Ban className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-[#e8ece8]">Safari Native + Chrome Extension</h3>
            <p className="text-sm text-[#9ba69e] leading-relaxed">
              Direct website blocking in Safari on macOS without requiring any browser extension. Chromium browsers (Google Chrome, Brave, Edge, Arc) sync seamlessly with our companion extension.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-7 space-y-4 hover:border-[#c3ed9b]/40 transition group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#242a25] border border-[#2b302c] text-[#c3ed9b] group-hover:scale-105 transition">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-[#e8ece8]">50,000+ Adult Domain Blocker</h3>
            <p className="text-sm text-[#9ba69e] leading-relaxed">
              Embedded system-wide filtering of ~50,000 adult domains across all major browsers with zero external network dependencies and zero browsing latency.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-7 space-y-4 hover:border-[#c3ed9b]/40 transition group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#242a25] border border-[#2b302c] text-[#c3ed9b] group-hover:scale-105 transition">
              <Database className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-[#e8ece8]">Private Screen Time Tracking</h3>
            <p className="text-sm text-[#9ba69e] leading-relaxed">
              Understand where your time goes. Hourly and daily aggregation for desktop applications and websites stored in your local SQLite database.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-7 space-y-4 hover:border-[#c3ed9b]/40 transition group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#242a25] border border-[#2b302c] text-[#c3ed9b] group-hover:scale-105 transition">
              <Cpu className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-[#e8ece8]">Durable OS Daemon Engine</h3>
            <p className="text-sm text-[#9ba69e] leading-relaxed">
              Supervised background engine powered by macOS LaunchAgent and Windows Task Scheduler. Survives system reboots and guarantees reliable protection.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-7 space-y-4 hover:border-[#c3ed9b]/40 transition group">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#242a25] border border-[#2b302c] text-[#c3ed9b] group-hover:scale-105 transition">
              <EyeOff className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-[#e8ece8]">100% Offline & Private</h3>
            <p className="text-sm text-[#9ba69e] leading-relaxed">
              No accounts, no email logins, no analytics servers, and zero cloud sync. Your data stays entirely on your computer, under your exclusive control.
            </p>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. WHY LOCAL-FIRST COMPARISON TABLE                       */}
      {/* ========================================================= */}
      <section id="why-local" className="py-20 border-t border-[#2b302c] bg-[#141715] px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#c3ed9b]/10 px-3 py-1 text-xs font-semibold text-[#c3ed9b] border border-[#c3ed9b]/25">
              <span>Architectural Integrity</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#e8ece8] tracking-tight">
              Preelock vs Typical Cloud Focus Apps
            </h2>
            <p className="text-sm sm:text-base text-[#9ba69e] max-w-xl mx-auto">
              Why builders and developers choose Preelock over monthly subscriptions.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse rounded-xl overflow-hidden border border-[#2b302c]">
              <thead>
                <tr className="bg-[#191c1a] text-xs uppercase tracking-wider text-[#9ba69e] border-b border-[#2b302c]">
                  <th className="py-4 px-6">Capability / Principle</th>
                  <th className="py-4 px-6 text-[#c3ed9b] font-bold">Preelock (Local-First)</th>
                  <th className="py-4 px-6 text-[#9ba69e]">Cloud Focus Apps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2b302c] bg-[#101211]">
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#e8ece8]">Privacy & Telemetry</td>
                  <td className="py-4 px-6 text-[#c3ed9b] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Zero data leaves your PC (Local SQLite)</span>
                  </td>
                  <td className="py-4 px-6 text-[#9ba69e]">Browsing & screen time synced to cloud</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#e8ece8]">Cost & Subscriptions</td>
                  <td className="py-4 px-6 text-[#c3ed9b] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>100% Free & Open-Source</span>
                  </td>
                  <td className="py-4 px-6 text-[#9ba69e]">$60 – $120 / year recurring fee</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#e8ece8]">Safari macOS Integration</td>
                  <td className="py-4 px-6 text-[#c3ed9b] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Direct native blocking (No extension needed)</span>
                  </td>
                  <td className="py-4 px-6 text-[#9ba69e]">Requires cumbersome extensions or VPN profiles</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#e8ece8]">Adult Domain Filtering</td>
                  <td className="py-4 px-6 text-[#c3ed9b] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Embedded 50,000+ domain filter</span>
                  </td>
                  <td className="py-4 px-6 text-[#9ba69e]">Requires external DNS routing</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#e8ece8]">Strict Commitment Mode</td>
                  <td className="py-4 px-6 text-[#c3ed9b] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Daemon-supervised 20s lock holds</span>
                  </td>
                  <td className="py-4 px-6 text-[#9ba69e]">Bypassed easily by force quitting</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#e8ece8]">User Account Requirement</td>
                  <td className="py-4 px-6 text-[#c3ed9b] flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>No account, no login screen</span>
                  </td>
                  <td className="py-4 px-6 text-[#9ba69e]">Mandatory account creation & email spam</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 7. TESTIMONIALS / WALL OF FLOW                            */}
      {/* ========================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#c3ed9b]/10 px-3 py-1 text-xs font-semibold text-[#c3ed9b] border border-[#c3ed9b]/25">
            <span>Built For Makers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#e8ece8] tracking-tight">
            Loved by Builders Who Ship
          </h2>
          <p className="text-sm sm:text-base text-[#9ba69e]">
            See how founders, software developers, and researchers protect their flow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 space-y-4">
            <p className="text-sm text-[#e8ece8] leading-relaxed">
              "Every other blocker was too easy to cheat by force quitting or disabling an extension. Preelock's strict daemon actually prevents me from giving up on difficult coding sprints."
            </p>
            <div className="pt-2 border-t border-[#2b302c] flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-[#242a25] border border-[#2b302c] flex items-center justify-center font-bold text-xs text-[#c3ed9b]">
                AK
              </div>
              <div>
                <div className="text-xs font-bold text-[#e8ece8]">Alex K.</div>
                <div className="text-[11px] text-[#9ba69e]">Full-Stack Indie Hacker</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 space-y-4">
            <p className="text-sm text-[#e8ece8] leading-relaxed">
              "Having native Safari blocking without needing a buggy extension is game changing on macOS. Plus knowing zero bytes of my screen time go to someone else's cloud."
            </p>
            <div className="pt-2 border-t border-[#2b302c] flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-[#242a25] border border-[#2b302c] flex items-center justify-center font-bold text-xs text-[#c3ed9b]">
                SR
              </div>
              <div>
                <div className="text-xs font-bold text-[#e8ece8]">Sarah R.</div>
                <div className="text-[11px] text-[#9ba69e]">UI/UX Designer & Founder</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 space-y-4">
            <p className="text-sm text-[#e8ece8] leading-relaxed">
              "The local SQLite architecture and the clean green matcha UI are so well thought out. It feels like an authentic tool built by someone who actually struggles with screen distraction."
            </p>
            <div className="pt-2 border-t border-[#2b302c] flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-[#242a25] border border-[#2b302c] flex items-center justify-center font-bold text-xs text-[#c3ed9b]">
                MN
              </div>
              <div>
                <div className="text-xs font-bold text-[#e8ece8]">Marcus N.</div>
                <div className="text-[11px] text-[#9ba69e]">AI Researcher & Student</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 8. FAQ ACCORDION                                          */}
      {/* ========================================================= */}
      <section id="faq" className="py-20 border-t border-[#2b302c] bg-[#141715] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-10">
          
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-[#e8ece8] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#9ba69e]">
              Everything you need to know about Preelock, its architecture, and downloads.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-[#2b302c] bg-[#191c1a] overflow-hidden transition"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm font-semibold text-[#e8ece8] hover:text-[#c3ed9b] transition"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-[#c3ed9b] shrink-0 ml-2" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#9ba69e] shrink-0 ml-2" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-[#9ba69e] leading-relaxed border-t border-[#2b302c]/50 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <p className="text-xs text-[#9ba69e]">
              Still have a question?{' '}
              <button
                onClick={() => setCurrentPage('contact')}
                className="text-[#c3ed9b] font-medium hover:underline"
              >
                Contact the founder directly →
              </button>
            </p>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 9. BOTTOM HIGH-CONVERTING CTA BANNER                      */}
      {/* ========================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="relative rounded-3xl border border-[#2b302c] bg-gradient-to-b from-[#191c1a] to-[#101211] p-8 sm:p-14 overflow-hidden shadow-2xl">
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#e8ece8] tracking-tight">
              Ready to achieve unbreakable focus?
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-[#9ba69e]">
              Join builders who take back their hours from endless feeds. Download Preelock for macOS and Windows today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => setCurrentPage('download')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#c3ed9b] px-6 py-3.5 text-sm font-bold text-[#172213] shadow-[0_0_30px_rgba(195,237,155,0.3)] hover:brightness-105 transition"
              >
                <Download className="h-4 w-4" />
                <span>Go to Downloads Hub</span>
              </button>

              <button
                onClick={() => setCurrentPage('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#2b302c] bg-[#141715] px-6 py-3.5 text-sm font-semibold text-[#e8ece8] hover:bg-[#242a25] transition"
              >
                <span>Contact Founder</span>
              </button>
            </div>

            <p className="text-xs text-[#9ba69e]/80">
              Free & Open Source • macOS Apple Silicon & Intel • Windows 10/11 • Chrome Extension • Microsoft Store
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
