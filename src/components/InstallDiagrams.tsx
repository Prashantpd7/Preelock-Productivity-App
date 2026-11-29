import React from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  Folder,
  Lock,
  Monitor,
  ShieldAlert,
  ShieldCheck,
  Store,
  X,
} from 'lucide-react';
import { ChromeIcon } from './Icons';

export interface FlowStepNode {
  step: string;
  label: string;
  sublabel: string;
  tone?: 'default' | 'warning' | 'trust';
}

/**
 * Horizontal connected overview diagram illustrating the end-to-end
 * installation and trust flow for a selected platform option.
 */
export const GuideFlowDiagram: React.FC<{ steps: FlowStepNode[] }> = ({ steps }) => {
  return (
    <div className="rounded-2xl border border-[#2b302c] bg-[#141715] p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c3ed9b]">
          Installation &amp; Trust Flow
        </span>
        <span className="text-[11px] text-[#8f9b91]">
          <span className="md:hidden">Follow top to bottom</span>
          <span className="hidden md:inline">Follow left to right</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        {steps.map((node, index) => {
          const isWarning = node.tone === 'warning';
          const isTrust = node.tone === 'trust';

          return (
            <div key={node.step} className="relative flex flex-col">
              <div
                className={`flex h-full flex-col justify-between rounded-xl border p-3.5 transition ${
                  isTrust
                    ? 'border-[#c3ed9b]/45 bg-[#c3ed9b]/[0.08]'
                    : isWarning
                    ? 'border-amber-300/30 bg-amber-200/[0.05]'
                    : 'border-[#2b302c] bg-[#191c1a]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isTrust
                        ? 'bg-[#c3ed9b] text-[#172213]'
                        : isWarning
                        ? 'bg-amber-300/20 text-amber-200'
                        : 'bg-[#242a25] text-[#9ba69e]'
                    }`}
                  >
                    {node.step}
                  </span>
                  {index < steps.length - 1 && (
                    <>
                      <ArrowDown
                        className="h-3.5 w-3.5 text-[#67756b] md:hidden"
                        aria-hidden="true"
                      />
                      <ArrowRight
                        className="hidden h-3.5 w-3.5 text-[#67756b] md:block"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </div>

                <div className="mt-3">
                  <p className="text-xs font-bold leading-snug text-[#e8ece8]">
                    {node.label}
                  </p>
                  <p className="mt-1 text-[11px] leading-4 text-[#9ba69e]">
                    {node.sublabel}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Windows Option 1 (Microsoft Store) mockup diagram.
 */
export const WindowsStoreDiagram: React.FC = () => (
  <div className="overflow-hidden rounded-2xl border border-[#2b302c] bg-[#101211] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
    <div className="flex items-center justify-between border-b border-[#2b302c] bg-[#141715] px-4 py-2.5">
      <div className="flex items-center gap-2 text-xs font-semibold text-[#e8ece8]">
        <Store className="h-3.5 w-3.5 text-[#c3ed9b]" />
        <span>Microsoft Store</span>
      </div>
      <span className="rounded-full border border-[#c3ed9b]/30 bg-[#c3ed9b]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#c3ed9b]">
        No warning
      </span>
    </div>

    <div className="space-y-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#2b302c] bg-[#191c1a] p-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2b302c] bg-[#101211]">
            <img
              src="/assets/preelock-logo.png"
              alt="Preelock"
              className="h-8 w-8 object-contain"
            />
          </div>
          <div>
            <p className="text-sm font-bold text-[#e8ece8]">Preelock</p>
            <p className="text-[11px] text-[#9ba69e]">Productivity · Free</p>
            <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-[#c3ed9b]">
              <ShieldCheck className="h-3 w-3" />
              Verified Store package
            </p>
          </div>
        </div>

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#c3ed9b] px-5 py-2 text-xs font-extrabold text-[#172213] ring-2 ring-[#c3ed9b]/40 ring-offset-2 ring-offset-[#191c1a]">
            Get
          </span>
          <span className="mt-1.5 block text-center text-[10px] font-semibold text-[#c3ed9b]">
            ① Click Get / Install
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 text-center text-[11px] sm:grid-cols-3">
        {[
          ['SmartScreen', 'Skipped (Store signed)'],
          ['Updates', 'Handled automatically'],
          ['Launch', 'Ready in Start Menu'],
        ].map(([title, desc]) => (
          <div
            key={title}
            className="rounded-lg border border-[#2b302c]/70 bg-[#141715] px-2.5 py-2"
          >
            <p className="font-semibold text-[#e8ece8]">{title}</p>
            <p className="mt-0.5 text-[10px] text-[#9ba69e]">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/**
 * Browser download warning mockup for Windows .exe downloads (Edge / Chrome).
 */
export const WindowsDownloadKeepDiagram: React.FC = () => (
  <div className="overflow-hidden rounded-2xl border border-[#2b302c] bg-[#101211] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
    <div className="flex items-center justify-between border-b border-[#2b302c] bg-[#141715] px-4 py-2.5">
      <div className="flex items-center gap-2 text-xs font-semibold text-[#e8ece8]">
        <Download className="h-3.5 w-3.5 text-[#c3ed9b]" />
        <span>Browser Downloads Bar (if Edge / Chrome asks)</span>
      </div>
      <span className="text-[10px] text-[#8f9b91]">Optional step</span>
    </div>

    <div className="space-y-4 p-5">
      <div className="rounded-xl border border-amber-300/25 bg-[#191c1a] p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-300/15 text-amber-200">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#e8ece8]">
                Preelock-Windows-Setup.exe
              </p>
              <p className="mt-0.5 text-[11px] text-[#9ba69e]">
                &ldquo;isn&apos;t commonly downloaded. Make sure you trust it before opening.&rdquo;
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-md border border-[#2b302c] bg-[#141715] px-2.5 py-1 text-[11px] text-[#8f9b91]">
              Delete
            </span>
            <span className="rounded-md border border-[#c3ed9b]/60 bg-[#c3ed9b]/15 px-2.5 py-1 text-[11px] font-bold text-[#c3ed9b]">
              ··· More
            </span>
          </div>
        </div>

        <div className="mt-3 ml-auto max-w-[230px] rounded-lg border border-[#3e4740] bg-[#141715] p-2 text-[11px] shadow-xl">
          <div className="flex items-center justify-between rounded-md bg-[#c3ed9b]/15 px-2.5 py-1.5 font-semibold text-[#c3ed9b]">
            <span>① Click Keep</span>
            <ArrowRight className="h-3 w-3" />
          </div>
          <div className="mt-1 flex items-center justify-between rounded-md bg-[#c3ed9b] px-2.5 py-1.5 font-bold text-[#172213]">
            <span>② Show more → Keep anyway</span>
            <Check className="h-3 w-3" />
          </div>
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-[#9ba69e]">
        Edge or Chrome shows this for brand-new `.exe` files without a paid commercial certificate. Choosing{' '}
        <span className="font-semibold text-[#e8ece8]">Keep anyway</span> keeps your browser protection enabled.
      </p>
    </div>
  </div>
);

/**
 * Two-stage annotated Windows Defender SmartScreen visual diagram.
 */
export const WindowsSmartScreenDiagram: React.FC = () => (
  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    {/* Frame 1: Initial SmartScreen */}
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#2b302c] bg-[#0c3f6e] p-4 text-white shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
      <div>
        <div className="flex items-center justify-between text-[10px] text-white/75">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <ShieldAlert className="h-3.5 w-3.5" />
            Windows SmartScreen
          </span>
          <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
            STEP A
          </span>
        </div>

        <h4 className="mt-3 text-sm font-bold text-white">
          Windows protected your PC
        </h4>
        <p className="mt-1.5 text-[11px] leading-relaxed text-white/85">
          Microsoft Defender SmartScreen prevented an unrecognized app from starting.
          Running this app might put your PC at risk.
        </p>

        <div className="mt-3 inline-flex flex-col items-start gap-1">
          <span className="rounded-md border border-[#c3ed9b] bg-[#172213]/90 px-2.5 py-1 text-[11px] font-bold text-[#c3ed9b] underline underline-offset-2 shadow-[0_0_16px_rgba(195,237,155,0.35)]">
            More info
          </span>
          <span className="text-[10px] font-bold text-[#c3ed9b]">
            ① Click &ldquo;More info&rdquo; here
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-end gap-2">
        <span className="text-[10px] text-white/65">Don&apos;t click yet →</span>
        <span className="rounded border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/80">
          Don&apos;t run
        </span>
      </div>
    </div>

    {/* Frame 2: Expanded SmartScreen */}
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#c3ed9b]/40 bg-[#0c3f6e] p-4 text-white shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
      <div>
        <div className="flex items-center justify-between text-[10px] text-white/75">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <ShieldCheck className="h-3.5 w-3.5 text-[#c3ed9b]" />
            After clicking &ldquo;More info&rdquo;
          </span>
          <span className="rounded bg-[#c3ed9b] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#172213]">
            STEP B
          </span>
        </div>

        <h4 className="mt-3 text-sm font-bold text-white">
          Windows protected your PC
        </h4>

        <div className="mt-2.5 space-y-1 rounded-lg bg-black/25 p-2.5 text-[11px]">
          <p>
            <span className="text-white/65">App: </span>
            <span className="font-semibold text-white">Preelock-Windows-Setup.exe</span>
          </p>
          <p>
            <span className="text-white/65">Publisher: </span>
            <span className="font-medium text-amber-200">Unknown publisher</span>
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-1.5">
        <div className="flex items-center justify-end gap-2">
          <span className="rounded-md border border-[#c3ed9b] bg-[#c3ed9b] px-3 py-1.5 text-[11px] font-extrabold text-[#172213] shadow-[0_0_20px_rgba(195,237,155,0.45)]">
            Run anyway
          </span>
          <span className="rounded border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white/75">
            Don&apos;t run
          </span>
        </div>
        <p className="text-right text-[10px] font-bold text-[#c3ed9b]">
          ② Click &ldquo;Run anyway&rdquo; to trust &amp; install
        </p>
      </div>
    </div>
  </div>
);

/**
 * Windows UAC & Windows Security Protection History mockup diagram.
 */
export const WindowsUacSecurityDiagram: React.FC = () => (
  <div className="space-y-3">
    {/* UAC Dialog */}
    <div className="overflow-hidden rounded-2xl border border-[#2b302c] bg-[#101211]">
      <div className="flex items-center justify-between border-b border-[#2b302c] bg-[#141715] px-4 py-2">
        <span className="text-[11px] font-semibold text-[#e8ece8]">
          User Account Control
        </span>
        <span className="rounded bg-amber-300/15 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
          Setup Prompt
        </span>
      </div>

      <div className="p-4">
        <p className="text-xs font-bold text-[#e8ece8]">
          Do you want to allow this app from an unknown publisher to make changes to your device?
        </p>
        <div className="mt-2.5 rounded-lg border border-[#2b302c] bg-[#191c1a] px-3 py-2 text-[11px] text-[#9ba69e]">
          <p className="font-semibold text-[#e8ece8]">Preelock-Windows-Setup.exe</p>
          <p className="mt-0.5">Publisher: Unknown · Origin: Downloaded installer</p>
        </div>
        <div className="mt-3 flex items-center justify-end gap-2">
          <span className="rounded-lg bg-[#c3ed9b] px-4 py-1.5 text-xs font-extrabold text-[#172213] ring-2 ring-[#c3ed9b]/40">
            Yes (Allow install)
          </span>
          <span className="rounded-lg border border-[#2b302c] bg-[#191c1a] px-4 py-1.5 text-xs text-[#8f9b91]">
            No
          </span>
        </div>
      </div>
    </div>

    {/* Windows Security Protection History note */}
    <div className="rounded-2xl border border-[#2b302c] bg-[#141715] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#c3ed9b]" />
          <span className="text-xs font-bold text-[#e8ece8]">
            If Windows Security ever pauses Preelock later:
          </span>
        </div>
        <span className="rounded-md border border-[#c3ed9b]/35 bg-[#c3ed9b]/10 px-2.5 py-1 text-[10px] font-bold text-[#c3ed9b]">
          Actions → Allow on device
        </span>
      </div>
      <p className="mt-2 text-[11px] leading-relaxed text-[#9ba69e]">
        Open <span className="text-[#e8ece8]">Windows Security → Protection history</span>, select the Preelock
        entry, and choose <span className="font-semibold text-[#e8ece8]">Allow on device</span>. Never turn off
        Real-time protection or SmartScreen globally.
      </p>
    </div>
  </div>
);

/**
 * Windows Permissions & Browser Pairing Architecture Diagram.
 */
export const WindowsPermissionsDiagram: React.FC = () => (
  <div className="rounded-2xl border border-[#2b302c] bg-[#101211] p-5">
    <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c3ed9b]">
      How Preelock Runs &amp; Connects on Windows
    </p>

    <div className="space-y-3">
      <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-[#e8ece8]">
            <Monitor className="h-4 w-4 shrink-0 text-[#c3ed9b]" />
            1. Preelock Desktop App (Local-First)
          </span>
          <span className="shrink-0 rounded-full bg-[#c3ed9b]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#c3ed9b]">
            Allow background &amp; startup
          </span>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-[#9ba69e]">
          Runs focus timers, app boundaries, and SQLite history locally. Requires WebView2 (built into Windows 11 / most Windows 10 PCs).
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 text-center text-[10px] font-semibold text-[#c3ed9b]">
        <span className="h-4 w-px shrink-0 bg-[#c3ed9b]/40" />
        <span>Local loopback bridge (127.0.0.1 — no cloud upload)</span>
        <span className="h-4 w-px shrink-0 bg-[#c3ed9b]/40" />
      </div>

      <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-[#e8ece8]">
            <ChromeIcon className="h-4 w-4 shrink-0 text-[#c3ed9b]" />
            2. Chrome / Edge / Brave Extension
          </span>
          <span className="shrink-0 rounded-full bg-[#c3ed9b]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#c3ed9b]">
            Pair in Connections
          </span>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-[#9ba69e]">
          Install <span className="text-[#e8ece8]">Preelock Focus</span> from Chrome Web Store, open{' '}
          <span className="text-[#e8ece8]">Preelock → Connections</span>, and pair your browser profile. If Windows Firewall asks for local access, click{' '}
          <span className="font-semibold text-[#c3ed9b]">Allow</span>.
        </p>
      </div>
    </div>
  </div>
);

/**
 * macOS Step 1: Drag Preelock.app into Applications inside the .dmg window.
 */
export const MacDmgDragDiagram: React.FC = () => (
  <div className="overflow-hidden rounded-2xl border border-[#2b302c] bg-[#101211] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
    <div className="flex items-center justify-between border-b border-[#2b302c] bg-[#141715] px-4 py-2.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff625a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffc04d]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#37c96b]" />
      </div>
      <span className="text-[11px] font-semibold text-[#9ba69e]">
        Preelock-macOS.dmg
      </span>
      <span className="text-[10px] text-[#67756b]">Finder</span>
    </div>

    <div className="p-4 sm:p-6">
      <div className="flex flex-row items-center justify-center gap-3 sm:gap-7">
        {/* Preelock App Icon */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#c3ed9b]/35 bg-[#191c1a] shadow-[0_0_24px_rgba(195,237,155,0.12)] sm:h-16 sm:w-16">
            <img
              src="/assets/preelock-logo.png"
              alt="Preelock App"
              className="h-8 w-8 object-contain sm:h-10 sm:w-10"
            />
          </div>
          <span className="text-[11px] font-semibold text-[#e8ece8] sm:text-xs">Preelock.app</span>
        </div>

        {/* Drag indicator */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1.5 rounded-full border border-dashed border-[#c3ed9b]/50 bg-[#c3ed9b]/10 px-2.5 py-1 text-[10px] font-bold text-[#c3ed9b] sm:gap-2 sm:px-3 sm:text-[11px]">
            <span>Drag into</span>
            <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </div>
          <span className="text-center text-[10px] text-[#8f9b91]">Don&apos;t run inside .dmg</span>
        </div>

        {/* Applications Folder */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#3e4740] bg-[#1a2229] text-sky-300 sm:h-16 sm:w-16">
            <Folder className="h-7 w-7 sm:h-9 sm:w-9" />
          </div>
          <span className="text-[11px] font-semibold text-[#e8ece8] sm:text-xs">Applications</span>
        </div>
      </div>

      <p className="mt-5 border-t border-[#2b302c]/70 pt-3 text-center text-[11px] text-[#9ba69e]">
        After copying, eject the disk image and open <span className="font-semibold text-[#e8ece8]">Preelock</span> from{' '}
        <span className="font-semibold text-[#e8ece8]">Applications</span>.
      </p>
    </div>
  </div>
);

/**
 * macOS Step 2: Gatekeeper initial popup ("Not Opened" / "Done" instead of "Move to Trash").
 */
export const MacGatekeeperAlertDiagram: React.FC = () => (
  <div className="overflow-hidden rounded-2xl border border-[#2b302c] bg-[#191c1a] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
    <div className="mx-auto max-w-sm rounded-2xl border border-white/10 bg-[#232624] p-5 text-center shadow-2xl">
      <div className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#141715]">
        <img
          src="/assets/preelock-logo.png"
          alt="Preelock"
          className="h-7 w-7 object-contain"
        />
        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-300 text-[#172213]">
          <AlertTriangle className="h-3 w-3" />
        </span>
      </div>

      <h4 className="mt-3 text-sm font-bold text-[#f0f3ef]">
        &ldquo;Preelock&rdquo; Not Opened
      </h4>
      <p className="mt-1.5 text-[11px] leading-relaxed text-[#b2bcb4]">
        Apple could not verify &ldquo;Preelock&rdquo; is free of malware that may harm your Mac or compromise your privacy.
      </p>

      <div className="mt-4 flex flex-col gap-2">
        <div className="flex items-center justify-between rounded-lg border border-[#c3ed9b] bg-[#c3ed9b] px-3 py-2 text-xs font-extrabold text-[#172213] shadow-[0_0_20px_rgba(195,237,155,0.28)]">
          <span>Done (or OK)</span>
          <span className="rounded bg-[#172213]/15 px-1.5 py-0.5 text-[10px]">
            ① Click Done
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-red-400/20 bg-red-500/10 px-3 py-1.5 text-xs text-red-200/80">
          <span>Move to Trash</span>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-red-300">
            <X className="h-3 w-3" />
            Do NOT click
          </span>
        </div>
      </div>
    </div>
  </div>
);

/**
 * macOS Step 3: System Settings -> Privacy & Security -> Security -> Open Anyway.
 */
export const MacPrivacySecurityDiagram: React.FC = () => (
  <div className="overflow-hidden rounded-2xl border border-[#2b302c] bg-[#101211] shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
    <div className="flex items-center justify-between border-b border-[#2b302c] bg-[#141715] px-4 py-2.5">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff625a]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffc04d]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#37c96b]" />
      </div>
      <span className="text-[11px] font-semibold text-[#e8ece8]">
        System Settings — Privacy &amp; Security
      </span>
      <span className="text-[10px] text-[#67756b]">macOS</span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-[150px_1fr]">
      {/* Settings Sidebar */}
      <div className="border-b border-[#2b302c] bg-[#141715]/60 p-2.5 text-[11px] sm:border-b-0 sm:border-r sm:p-3">
        <div className="flex flex-wrap gap-1 sm:block sm:space-y-1">
          {['General', 'Appearance', 'Accessibility', 'Privacy & Security', 'Desktop & Dock'].map((item) => {
            const active = item === 'Privacy & Security';
            return (
              <div
                key={item}
                className={`rounded-md px-2.5 py-1.5 font-medium ${
                  active
                    ? 'bg-[#c3ed9b]/15 font-bold text-[#c3ed9b]'
                    : 'text-[#8f9b91]'
                }`}
              >
                {item}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Pane */}
      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-[#e8ece8]">Security</span>
          <span className="text-[#8f9b91]">Scroll down to bottom</span>
        </div>

        <div className="rounded-xl border border-[#2b302c] bg-[#191c1a] p-3 text-[11px] text-[#9ba69e]">
          Allow applications from: <span className="font-semibold text-[#e8ece8]">App Store &amp; Known Developers</span>
        </div>

        <div className="rounded-xl border border-[#c3ed9b]/45 bg-[#c3ed9b]/[0.07] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#e8ece8]">
                &ldquo;Preelock&rdquo; was blocked to protect your Mac.
              </p>
              <p className="mt-0.5 text-[10px] text-[#9ba69e]">
                Appears right after you click &ldquo;Done&rdquo; on Step 2.
              </p>
            </div>
            <span className="shrink-0 rounded-lg bg-[#c3ed9b] px-3 py-1.5 text-xs font-extrabold text-[#172213] ring-2 ring-[#c3ed9b]/40">
              Open Anyway
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#c3ed9b]/20 pt-2.5 text-[10px] font-semibold text-[#c3ed9b]">
            <Lock className="h-3 w-3 shrink-0" />
            <span>② Click &ldquo;Open Anyway&rdquo; → ③ Confirm with Touch ID or Mac password</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/**
 * macOS Step 4: Granting macOS permissions & Safari/Chrome integration.
 */
export const MacAppPermissionsDiagram: React.FC = () => (
  <div className="overflow-hidden rounded-2xl border border-[#2b302c] bg-[#101211] p-5">
    <div className="mb-3 flex items-center justify-between">
      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#c3ed9b]">
        Allow Preelock in Your Mac Apps
      </span>
      <span className="text-[10px] text-[#8f9b91]">Privacy &amp; Security</span>
    </div>

    <div className="space-y-2.5">
      {[
        {
          title: 'Accessibility',
          path: 'System Settings → Privacy & Security → Accessibility',
          desc: 'Toggle Preelock ON when prompted so it can detect active apps and enforce focus rules.',
          status: 'Toggle ON',
        },
        {
          title: 'Automation (Safari Controls)',
          path: 'System Settings → Privacy & Security → Automation → Preelock',
          desc: 'Allow Preelock to control Safari for built-in Safari website blocking (no Safari extension needed).',
          status: 'Allow Safari',
        },
        {
          title: 'Local Activity Consent (In-App)',
          path: 'Inside Preelock Setup',
          desc: 'Optional screen-time checks are disclosed inside Preelock; your data stays on your Mac in SQLite.',
          status: 'Your Choice',
        },
        {
          title: 'Chrome / Brave / Edge (Optional)',
          path: 'Chrome Web Store + Preelock → Connections',
          desc: 'Install the Preelock Focus extension and pair your Chromium profile inside Preelock.',
          status: 'Pair Profile',
        },
      ].map((row) => (
        <div
          key={row.title}
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#2b302c] bg-[#191c1a] p-3"
        >
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#e8ece8]">{row.title}</p>
            <p className="text-[10px] font-medium text-[#c3ed9b]/90">{row.path}</p>
            <p className="mt-1 text-[11px] leading-snug text-[#9ba69e]">{row.desc}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#c3ed9b]/35 bg-[#c3ed9b]/10 px-2.5 py-1 text-[10px] font-bold text-[#c3ed9b]">
            <CheckCircle2 className="h-3 w-3" />
            {row.status}
          </span>
        </div>
      ))}
    </div>
  </div>
);
