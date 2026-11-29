import React, { useState } from 'react';
import { Page } from '../types';
import {
  Mail,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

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

  const openMailto = () => {
    const subject = encodeURIComponent(`[Preelock ${formData.category}] ${formData.subject || 'Inquiry'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCategory: ${formData.category}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:prashantdwivedi2112@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#e8ece8] tracking-tight">
          Let’s talk Preelock
        </h1>
        <p className="text-base text-[#9ba69e] leading-relaxed">
          Have a setup question, found a bug, or have an idea? Send a note to the developer.
        </p>
      </div>

      <div className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
        <a
          href="mailto:prashantdwivedi2112@gmail.com"
          className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#2b302c] bg-[#191c1a] p-4 transition hover:border-[#c3ed9b]/50"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c3ed9b]/10 text-[#c3ed9b]">
            <Mail className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-[#e8ece8]">Email Prashant</span>
            <span className="block break-all text-[11px] text-[#9ba69e]">prashantdwivedi2112@gmail.com</span>
          </span>
        </a>

        <a
          href="https://www.linkedin.com/in/prashantpd7/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#2b302c] bg-[#191c1a] p-4 transition hover:border-[#c3ed9b]/50"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c3ed9b]/10 text-[#c3ed9b]">
            <span className="text-base font-bold tracking-tight">in</span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs font-semibold text-[#e8ece8]">Connect on LinkedIn</span>
            <span className="block truncate text-[11px] text-[#9ba69e]">linkedin.com/in/prashantpd7</span>
          </span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9ba69e]" />
        </a>
      </div>
        
      <div className="mx-auto w-full max-w-3xl">
        <div className="rounded-2xl border border-[#2b302c] bg-[#191c1a] p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#e8ece8]">Write a message</h2>
            <p className="text-xs text-[#9ba69e]">
              This form prepares an email in your mail app; it does not send anything from this website.
            </p>
          </div>

          {formSubmitted ? (
            <div className="rounded-xl bg-[#c3ed9b]/10 border border-[#c3ed9b]/30 p-6 text-center space-y-4 animate-in fade-in">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#c3ed9b]/20 text-[#c3ed9b]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-[#e8ece8]">Message Prepared!</h3>
              <p className="text-xs sm:text-sm text-[#9ba69e] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#e8ece8]">{formData.name || 'Friend'}</span>! Your message is ready. Use the button below to send it through your mail app.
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
                  <option value="General Note">☕ General Note</option>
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
                  <span>Preparing email...</span>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Prepare email</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};
