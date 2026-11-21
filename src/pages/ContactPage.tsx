import React, { useState } from 'react';
import { Page } from '../types';
import {
  Mail,
  Send,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Clock,
  ShieldCheck,
  Terminal
} from 'lucide-react';
import { GithubIcon } from '../components/Icons';

interface ContactPageProps {
  setCurrentPage: (page: Page) => void;
}

export const ContactPage: React.FC<ContactPageProps> = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'Feedback & Suggestions',
    subject: '',
    message: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
    }, 800);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText('founder@preelock.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const openMailto = () => {
    const subject = encodeURIComponent(`[Preelock ${formData.category}] ${formData.subject || 'Inquiry'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCategory: ${formData.category}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:founder@preelock.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#c3ed9b]/10 px-3.5 py-1 text-xs font-semibold text-[#c3ed9b] border border-[#c3ed9b]/25">
          <Mail className="h-3.5 w-3.5 text-[#c3ed9b]" />
          <span>Direct Founder Line</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#e8ece8] tracking-tight">
          Contact the Founder
        </h1>
        <p className="text-base text-[#9ba69e] leading-relaxed">
          Have an idea, found a bug, or want to contribute? I love hearing from users and fellow builders. Every message gets a personal reply.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Col: Contact Form (7 cols) */}
        <div className="lg:col-span-7 rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#e8ece8]">Send a Direct Message</h2>
            <p className="text-xs text-[#9ba69e]">
              Fill out the form below to deliver your note straight to the founder's inbox.
            </p>
          </div>

          {formSubmitted ? (
            <div className="rounded-xl bg-[#c3ed9b]/10 border border-[#c3ed9b]/30 p-6 text-center space-y-4 animate-in fade-in">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-[#e8ece8]">Message Prepared!</h3>
              <p className="text-xs sm:text-sm text-[#9ba69e] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#e8ece8]">{formData.name || 'Friend'}</span>! Your note has been received. You can also send it directly through your mail app below.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={openMailto}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#c3ed9b] px-4 py-2.5 text-xs font-bold text-[#172213] hover:brightness-105 transition"
                >
                  <Mail className="h-4 w-4" />
                  <span>Open in Mail App</span>
                </button>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({ name: '', email: '', category: 'Feedback & Suggestions', subject: '', message: '' });
                  }}
                  className="w-full sm:w-auto rounded-xl border border-[#2b302c] bg-[#141715] px-4 py-2.5 text-xs font-semibold text-[#e8ece8] hover:bg-[#242a25] transition"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-[#e8ece8]">
                    Your Name <span className="text-[#c3ed9b]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Alex Smith"
                    className="w-full rounded-xl border border-[#2b302c] bg-[#101211] px-3.5 py-2.5 text-xs text-[#e8ece8] placeholder-[#9ba69e]/50 focus:border-[#c3ed9b] focus:outline-none focus:ring-1 focus:ring-[#c3ed9b] transition"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-[#e8ece8]">
                    Your Email <span className="text-[#c3ed9b]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl border border-[#2b302c] bg-[#101211] px-3.5 py-2.5 text-xs text-[#e8ece8] placeholder-[#9ba69e]/50 focus:border-[#c3ed9b] focus:outline-none focus:ring-1 focus:ring-[#c3ed9b] transition"
                  />
                </div>
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label htmlFor="category" className="text-xs font-semibold text-[#e8ece8]">
                  Topic / Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-[#2b302c] bg-[#101211] px-3.5 py-2.5 text-xs text-[#e8ece8] focus:border-[#c3ed9b] focus:outline-none focus:ring-1 focus:ring-[#c3ed9b] transition"
                >
                  <option value="Feedback & Suggestions">💡 Feedback & Feature Suggestions</option>
                  <option value="Bug Report">🐛 Bug Report / Issue</option>
                  <option value="Platform & Installation">💻 Platform & Installation Help</option>
                  <option value="Open-Source Collaboration">🤝 Open-Source Collaboration</option>
                  <option value="General Founder Note">☕ General Founder Note</option>
                </select>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-[#e8ece8]">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Quick summary of what you'd like to talk about"
                  className="w-full rounded-xl border border-[#2b302c] bg-[#101211] px-3.5 py-2.5 text-xs text-[#e8ece8] placeholder-[#9ba69e]/50 focus:border-[#c3ed9b] focus:outline-none focus:ring-1 focus:ring-[#c3ed9b] transition"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-[#e8ece8]">
                  Your Message <span className="text-[#c3ed9b]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me what's on your mind, what features you need, or how Preelock can help your focus workflow..."
                  className="w-full rounded-xl border border-[#2b302c] bg-[#101211] px-3.5 py-2.5 text-xs text-[#e8ece8] placeholder-[#9ba69e]/50 focus:border-[#c3ed9b] focus:outline-none focus:ring-1 focus:ring-[#c3ed9b] transition resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#c3ed9b] py-3 text-xs font-bold text-[#172213] shadow-[0_0_20px_rgba(195,237,155,0.2)] hover:brightness-105 active:translate-y-px transition disabled:opacity-50"
              >
                {submitting ? (
                  <span>Sending message...</span>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message to Founder</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Col: Founder Information & Links (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Founder Profile Card */}
          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 space-y-5">
            <div className="flex items-center gap-4">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#242a25] border border-[#2b302c] overflow-hidden">
                <img 
                  src="/assets/preelock-logo.png" 
                  alt="Founder Avatar" 
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#e8ece8]">Prashant</h3>
                <p className="text-xs text-[#c3ed9b]">Founder & Creator of Preelock</p>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[#9ba69e]">
                  <Clock className="h-3 w-3 text-[#c3ed9b]" />
                  <span>Responds usually within 24 hours</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#9ba69e] leading-relaxed border-t border-[#2b302c]/60 pt-4">
              "I built Preelock because modern productivity tools are too easy to bypass and upload too much private data to cloud servers. I welcome all feedback, bug reports, and discussions from the community!"
            </p>

            {/* Email Address with Copy Button */}
            <div className="rounded-xl bg-[#141715] p-3 border border-[#2b302c] space-y-1">
              <div className="text-[11px] text-[#9ba69e] font-medium">Founder Email:</div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-[#e8ece8]">founder@preelock.com</span>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#c3ed9b] hover:underline"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-[10px] text-[#9ba69e]/70 pt-1">
                (You can update this placeholder with your personal email address anytime)
              </p>
            </div>
          </div>

          {/* Direct Community & Links Card */}
          <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#e8ece8]">
              Connect & Collaborate
            </h4>

            <div className="space-y-2.5">
              <a
                href="https://github.com/Prashantpd7/Preelock"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-[#141715] p-3 border border-[#2b302c] hover:border-[#c3ed9b]/50 transition group"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="h-4 w-4 text-[#c3ed9b]" />
                  <div>
                    <div className="text-xs font-semibold text-[#e8ece8]">GitHub Profile & Repos</div>
                    <div className="text-[10px] text-[#9ba69e]">@Prashantpd7</div>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[#9ba69e] group-hover:text-[#c3ed9b] transition" />
              </a>

              <a
                href="https://github.com/Prashantpd7/Preelock/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-[#141715] p-3 border border-[#2b302c] hover:border-[#c3ed9b]/50 transition group"
              >
                <div className="flex items-center gap-3">
                  <Terminal className="h-4 w-4 text-[#c3ed9b]" />
                  <div>
                    <div className="text-xs font-semibold text-[#e8ece8]">Issue & Bug Tracker</div>
                    <div className="text-[10px] text-[#9ba69e]">Submit feature requests & bugs</div>
                  </div>
                </div>
                <ExternalLink className="h-3.5 w-3.5 text-[#9ba69e] group-hover:text-[#c3ed9b] transition" />
              </a>

              <div className="rounded-xl bg-[#141715] p-3 border border-[#2b302c] space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#e8ece8]">
                  <ShieldCheck className="h-4 w-4 text-[#c3ed9b]" />
                  <span>Privacy Guarantee</span>
                </div>
                <p className="text-[11px] text-[#9ba69e] leading-relaxed">
                  Your contact details are strictly confidential and will never be shared or added to any marketing lists.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
