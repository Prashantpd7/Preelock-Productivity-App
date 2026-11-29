import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  Clock3,
  Database,
  Download,
  Eye,
  ListChecks,
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react';
import { AppleIcon, WindowsIcon } from '../components/Icons';
import { Page } from '../types';

interface HomePageProps {
  setCurrentPage: (page: Page) => void;
  onSelectDownloadPlatform?: (platformId: string) => void;
  onAboutSectionInView?: (inView: boolean) => void;
}

const features = [
  {
    icon: Clock3,
    label: 'Focus',
    title: 'Sessions with a clear finish line',
    description:
      'Choose a task, set a target, and pick Flexible or Strict behavior to match the kind of work in front of you.',
  },
  {
    icon: LockKeyhole,
    label: 'Boundaries',
    title: 'A little friction around distractions',
    description:
      'Set app and website rules for a session, or use time allowances and scheduled blocks to make your limits easier to keep.',
  },
  {
    icon: Eye,
    label: 'Awareness',
    title: 'See where your screen time goes',
    description:
      'Review local summaries for app and browser activity. Activity checks are disclosed and require your consent.',
  },
  {
    icon: ListChecks,
    label: 'Planning',
    title: 'Tasks, saved setups, and schedules',
    description:
      'Start with a task, reuse a setup that works, or plan a one-time or recurring block around your week.',
  },
  {
    icon: CalendarDays,
    label: 'Rhythm',
    title: 'Breaks that fit between sessions',
    description:
      'Build a sustainable routine with timed breaks, reminders, and daily focus goals instead of relying on willpower alone.',
  },
  {
    icon: Database,
    label: 'Privacy',
    title: 'Your history stays on your device',
    description:
      'Preelock stores its data in a local SQLite database. No account or cloud sync is needed to use the app.',
  },
];

const faqs = [
  {
    question: 'What is Preelock?',
    answer:
      'Preelock is a local-first desktop focus app for macOS and Windows. It brings focus sessions, app and browser boundaries, task planning, and screen-time summaries together in one place.',
  },
  {
    question: 'What does Strict mode do?',
    answer:
      'Strict sessions make it harder to change course from inside the app while a session is active. They are a commitment aid, not an administrator-proof device lock: the operating system and a person with access to your computer remain in control.',
  },
  {
    question: 'How does browser blocking work?',
    answer:
      'Safari website controls are integrated into the macOS desktop app. Chrome and compatible Chromium browsers use the Preelock extension from the Chrome Web Store, paired with the desktop app. Browser rules depend on the platform and connected profile; YouTube-specific blocking is not available in Safari.',
  },
  {
    question: 'Does Preelock upload my activity?',
    answer:
      'The app is designed to keep its session history and activity data on your computer in SQLite. Activity sampling is disclosed and requires consent. The product does not require an account or cloud sync.',
  },
  {
    question: 'Which systems are supported?',
    answer:
      'Preelock provides macOS builds for Apple Silicon and Intel, and a 64-bit Windows build. Some controls are platform-specific and may require permissions, WebView2, or a paired browser extension.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentPage,
  onSelectDownloadPlatform,
  onAboutSectionInView,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const aboutSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!onAboutSectionInView) return;
    const element = aboutSectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => onAboutSectionInView(entry.isIntersecting),
      { rootMargin: '-80px 0px -40% 0px', threshold: 0 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [onAboutSectionInView]);

  const handleDownloadClick = (platformId?: string) => {
    if (platformId) onSelectDownloadPlatform?.(platformId);
    setCurrentPage('download');
  };

  const scrollTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="relative overflow-hidden">
      <section className="relative isolate px-4 pb-20 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] bg-[radial-gradient(ellipse_at_76%_26%,rgba(195,237,155,0.12),transparent_38%),radial-gradient(ellipse_at_12%_6%,rgba(195,237,155,0.08),transparent_32%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] opacity-[0.12] [background-image:linear-gradient(rgba(195,237,155,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(195,237,155,0.18)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#c3ed9b]/20 bg-[#c3ed9b]/[0.07] px-3.5 py-2 text-xs font-semibold tracking-wide text-[#c3ed9b]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c3ed9b] shadow-[0_0_12px_rgba(195,237,155,0.8)]" />
              A local-first focus app for macOS and Windows
            </div>

            <h1 className="max-w-[13ch] text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-[#f0f3ef] sm:text-6xl lg:text-7xl">
              Make room for your best work.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-[#aeb8b0] sm:text-lg sm:leading-8">
              Plan a session. Set the boundaries you want. See how your time
              went. Preelock brings focus tools and screen-time awareness
              together—while keeping your history on your device.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => handleDownloadClick()}
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#c3ed9b] px-5 text-sm font-bold text-[#172213] shadow-[0_10px_36px_rgba(133,188,93,0.18)] transition hover:-translate-y-0.5 hover:bg-[#d0f2b0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3ed9b]"
              >
                <Download className="h-4 w-4" />
                Get Preelock
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={() => scrollTo('features')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 text-sm font-semibold text-[#e8ece8] transition hover:border-[#c3ed9b]/35 hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3ed9b]"
              >
                Explore the features
                <ChevronDown className="h-4 w-4 text-[#c3ed9b]" />
              </button>
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-2 border-t border-white/10 pt-5 sm:gap-4">
              {[
                ['No account', 'to get started'],
                ['Local SQLite', 'for your history'],
                ['Open source', 'MIT licensed app'],
              ].map(([title, detail]) => (
                <div key={title}>
                  <p className="text-[13px] font-semibold text-[#e8ece8] sm:text-sm">{title}</p>
                  <p className="mt-1 text-[11px] leading-4 text-[#859187] sm:text-xs">
                    {detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[690px] scroll-mt-20" id="demo-preview">
            <div
              aria-hidden="true"
              className="absolute -inset-8 -z-10 rounded-[3rem] bg-[#c3ed9b]/[0.07] blur-3xl"
            />
            <div className="overflow-hidden rounded-[1.4rem] border border-white/[0.12] bg-[#121512] p-2 shadow-[0_32px_100px_rgba(0,0,0,0.55)] sm:rounded-[1.8rem] sm:p-3">
              <div className="flex h-10 items-center justify-between border-b border-white/[0.08] px-3 sm:px-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff625a]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffc04d]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#37c96b]" />
                </div>
                <span className="text-[11px] font-medium tracking-wide text-[#8f9b91]">
                  PREELOCK <span className="px-1 text-[#58635a]">/</span> FOCUS SESSIONS
                </span>
                <span className="rounded-full border border-[#c3ed9b]/20 bg-[#c3ed9b]/[0.07] px-2 py-1 text-[9px] font-semibold text-[#c3ed9b]">
                  ON DEVICE
                </span>
              </div>
              <img
                src="/assets/preelock-app-overview.jpg"
                alt="Preelock desktop app showing focus sessions, schedules, one-shot blocks, and allowances"
                className="block h-auto w-full rounded-b-xl"
                fetchPriority="high"
              />
            </div>

            <div className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-[#181d19]/95 p-3.5 shadow-2xl backdrop-blur-xl sm:absolute sm:-left-7 sm:bottom-8 sm:mt-0 sm:w-auto sm:max-w-[260px] sm:p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c3ed9b]/15 bg-[#c3ed9b]/[0.08] text-[#c3ed9b]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold text-[#edf1ec]">
                  Your focus, your rules
                </span>
                <span className="mt-1 block text-[11px] leading-4 text-[#99a49b]">
                  Flexible sessions or a stricter commitment.
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-7xl border-y border-white/[0.08] py-5 lg:mt-24">
          <div className="grid gap-4 text-sm sm:grid-cols-3 sm:gap-8">
            {[
              'Make a plan before the timer starts',
              'Choose boundaries that fit the task',
              'Reflect without sending your history to a cloud',
            ].map((item, index) => (
              <div key={item} className="flex items-center gap-3 text-[#b8c2ba]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#c3ed9b]/20 bg-[#c3ed9b]/[0.06] text-[11px] font-semibold text-[#c3ed9b]">
                  0{index + 1}
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="preelock-in-action"
        className="scroll-mt-20 border-y border-white/[0.07] bg-[#141715]/75 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        aria-labelledby="workflow-title"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
          <div
            ref={aboutSectionRef}
            id="preelock-in-action-fit"
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#101211] p-2 shadow-[0_28px_90px_rgba(0,0,0,0.35)] sm:rounded-3xl sm:p-3"
          >
            <img
              src="/assets/preelock-focus-session.png"
              alt="Preelock focus setup with task, focus duration, activity check, and flexible or strict session options"
              className="block h-auto w-full rounded-xl"
              loading="lazy"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 py-3 text-[11px] text-[#8f9b91] sm:px-3">
              <span>Choose your task and session boundaries</span>
              <span className="inline-flex items-center gap-1.5 text-[#c3ed9b]">
                <Check className="h-3.5 w-3.5" />
                You stay in control
              </span>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#c3ed9b]">
              A thoughtful workflow
            </p>
            <h2
              id="workflow-title"
              className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#f0f3ef] sm:text-4xl"
            >
              Turn “I should focus” into a plan you can follow.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#a3ada5] sm:text-base">
              Preelock brings the small decisions together before you begin, so
              your tools can support the work instead of competing for your
              attention.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  number: '01',
                  title: 'Name the work',
                  text: 'Attach a session to a task, or create a quick focus block.',
                },
                {
                  number: '02',
                  title: 'Pick your guardrails',
                  text: 'Choose a duration, focus checks, apps, websites, and a session style.',
                },
                {
                  number: '03',
                  title: 'Review your rhythm',
                  text: 'Use on-device history and summaries to see what helped.',
                },
              ].map((step) => (
                <div key={step.number} className="flex gap-4">
                  <span className="pt-0.5 font-mono text-xs text-[#c3ed9b]">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#e8ece8]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#8f9b91]">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
        aria-labelledby="features-title"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#c3ed9b]">
                The toolkit
              </p>
              <h2
                id="features-title"
                className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#f0f3ef] sm:text-4xl"
              >
                Less noise. More intention.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#98a39a]">
              Useful structure for the full workday—from choosing a task to
              understanding where your time went.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-white/[0.045] to-white/[0.015] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c3ed9b]/25 hover:from-[#c3ed9b]/[0.07] sm:p-7"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c3ed9b]/15 bg-[#c3ed9b]/[0.06] text-[#c3ed9b]">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-[#5f6b61]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8f9b91]">
                    {feature.label}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#edf1ec]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#98a39a]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="why-local"
        className="scroll-mt-20 border-y border-white/[0.07] bg-[#141715]/75 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
        aria-labelledby="privacy-title"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#c3ed9b]">
              Private by design
            </p>
            <h2
              id="privacy-title"
              className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#f0f3ef] sm:text-4xl"
            >
              Your focus history belongs to you.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#a3ada5] sm:text-base">
              Preelock is built to work without an account or cloud sync. Its
              session data lives in a local SQLite database on your computer,
              and activity checks are something you explicitly choose.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'No account or sign-in required',
                'Local database for sessions and settings',
                'No cloud sync needed for core workflows',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-[#c1cbc2]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#c3ed9b]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101211] p-5 sm:p-7">
            <div className="flex items-center gap-3 border-b border-white/[0.08] pb-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c3ed9b]/[0.08] text-[#c3ed9b]">
                <Database className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#edf1ec]">
                  A local-first foundation
                </p>
                <p className="mt-1 text-xs text-[#89958c]">
                  Session data stays close to the app
                </p>
              </div>
            </div>
            <div className="grid gap-3 pt-5 sm:grid-cols-3">
              {[
                ['01', 'You', 'Choose what to track'],
                ['02', 'Preelock', 'Keeps local records'],
                ['03', 'Your device', 'Stores your history'],
              ].map(([number, title, caption]) => (
                <div
                  key={number}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4"
                >
                  <span className="font-mono text-[10px] text-[#c3ed9b]">
                    {number}
                  </span>
                  <p className="mt-3 text-sm font-semibold text-[#e8ece8]">
                    {title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#89958c]">
                    {caption}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-5 text-[#778279]">
              Local storage is not encryption or a device-level access control.
              Protect your computer with the operating-system account and
              security tools you already trust.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28" aria-labelledby="platforms-title">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c3ed9b]">
                Find your build
              </p>
              <h2
                id="platforms-title"
                className="text-3xl font-semibold tracking-[-0.04em] text-[#f0f3ef] sm:text-4xl"
              >
                Made for your desktop.
              </h2>
            </div>
            <button
              onClick={() => handleDownloadClick()}
              className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-[#c3ed9b] transition hover:text-[#d4f4b7] sm:self-auto"
            >
              All downloads and setup help
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              {
                id: 'mac-silicon',
                title: 'macOS · Apple Silicon',
                detail: 'Native build for M-series Macs',
                Icon: AppleIcon,
                badge: 'ARM64',
              },
              {
                id: 'mac-intel',
                title: 'macOS · Intel',
                detail: 'Build for Intel-based Macs',
                Icon: AppleIcon,
                badge: 'x86_64',
              },
              {
                id: 'windows',
                title: 'Windows 10 / 11',
                detail: '64-bit installer',
                Icon: WindowsIcon,
                badge: 'x64',
              },
            ].map(({ id, title, detail, Icon, badge }) => (
              <button
                key={id}
                onClick={() => handleDownloadClick(id)}
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5 text-left transition hover:border-[#c3ed9b]/30 hover:bg-[#c3ed9b]/[0.04]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#101211] text-[#c3ed9b]">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[#e8ece8]">
                    {title}
                  </span>
                  <span className="mt-1 block text-xs text-[#89958c]">
                    {detail}
                  </span>
                </span>
                <span className="flex flex-col items-end gap-2">
                  <span className="rounded-full border border-white/10 px-2 py-1 font-mono text-[9px] text-[#a2ada4]">
                    {badge}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#637065] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c3ed9b]" />
                </span>
              </button>
            ))}
          </div>

          <p className="mt-4 text-xs leading-5 text-[#778279]">
            Preelock Focus is a companion extension for supported Chromium
            browsers. Browser controls and other native features vary by
            platform; the downloads page includes setup details.
          </p>
        </div>
      </section>

      <section
        className="border-y border-white/[0.07] bg-[#141715]/75 px-4 py-16 sm:px-6 lg:px-8"
        aria-labelledby="boundaries-title"
      >
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[0.32fr_1fr] md:gap-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c3ed9b]">
            Good to know
          </p>
          <div>
            <h2
              id="boundaries-title"
              className="max-w-3xl text-xl font-semibold leading-8 text-[#e8ece8] sm:text-2xl"
            >
              Focus support, not a promise of perfect enforcement.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#98a39a]">
              App controls depend on the operating system. Website rules need a
              connected, supported browser profile. Preelock does not lock down
              the whole device, prevent administrator access, or guarantee that
              every distraction can be blocked. You stay in control of your
              computer.
            </p>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
        aria-labelledby="faq-title"
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-9 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c3ed9b]">
              Clear answers
            </p>
            <h2
              id="faq-title"
              className="text-3xl font-semibold tracking-[-0.04em] text-[#f0f3ef] sm:text-4xl"
            >
              Frequently asked
            </h2>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              const answerId = `faq-answer-${index}`;
              return (
                <article
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-white/[0.09] bg-white/[0.025]"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left text-sm font-semibold text-[#e8ece8] transition hover:text-[#c3ed9b] sm:px-6"
                    >
                      {faq.question}
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-[#c3ed9b]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#89958c]" />
                      )}
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={answerId}
                      className="border-t border-white/[0.07] px-5 pb-5 pt-4 text-sm leading-6 text-[#9ba69e] sm:px-6"
                    >
                      {faq.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          <p className="mt-7 text-center text-sm text-[#89958c]">
            Need help with setup?{' '}
            <button
              onClick={() => setCurrentPage('contact')}
              className="font-semibold text-[#c3ed9b] hover:underline"
            >
              Talk to us
            </button>
          </p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#c3ed9b]/15 bg-[radial-gradient(ellipse_at_80%_0%,rgba(195,237,155,0.13),transparent_45%),linear-gradient(135deg,#1a201b,#121512_65%)] px-6 py-12 sm:px-12 sm:py-16">
          <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c3ed9b]">
                Your next session starts here
              </p>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-[#f0f3ef] sm:text-4xl">
                Make focus feel a little more possible.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#a3ada5]">
                Explore the current release, choose your platform, and see the
                setup notes before you install.
              </p>
            </div>
            <button
              onClick={() => handleDownloadClick()}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#c3ed9b] px-5 text-sm font-bold text-[#172213] transition hover:-translate-y-0.5 hover:bg-[#d0f2b0]"
            >
              <Download className="h-4 w-4" />
              Go to downloads
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
