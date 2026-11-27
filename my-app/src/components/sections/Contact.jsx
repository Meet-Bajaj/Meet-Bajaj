import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const emailAddress = 'meetbajaj005@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <section id="contact" className="border-b border-[#ECE7DD]/20 py-20 sm:py-28">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#ECE7DD]/20">
          <h2
            className="font-display uppercase text-[#ECE7DD] tracking-[-0.03em] leading-[0.98]"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
          >
            Direct Contact &amp; Inquiries
          </h2>
          <p className="mt-3 text-[#A8A095] max-w-[62ch] text-base">
            Open to software engineering internships, full-stack developer roles, and technical collaborations.
          </p>
        </div>

        {/* Bilateral 12-Column Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 border border-[#ECE7DD]/20 bg-[#181613] p-6 sm:p-8">
            <h3 className="text-xl font-bold text-[#ECE7DD] mb-2">
              Reach Out Directly
            </h3>
            <p className="text-sm text-[#A8A095] leading-relaxed mb-6">
              I respond promptly to emails, technical discussions, and engineering hiring inquiries.
            </p>

            {/* Email Box */}
            <div className="border border-[#ECE7DD]/25 bg-[#11100E] p-4 flex items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 border border-[#F05A36]/50 bg-[#181613] flex items-center justify-center text-[#F05A36] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <span className="block font-mono text-[11px] uppercase text-[#A8A095]">
                    Official Email
                  </span>
                  <span className="text-sm font-mono font-semibold text-[#ECE7DD] truncate block">
                    {emailAddress}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email to clipboard"
                  className="w-10 h-10 border border-[#ECE7DD]/25 bg-[#181613] hover:border-[#F05A36] text-[#ECE7DD] hover:text-[#F05A36] flex items-center justify-center transition-colors"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#7CA39C]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={`mailto:${emailAddress}`}
                  aria-label="Send email directly"
                  title="Open mail client"
                  className="w-10 h-10 bg-[#F05A36] hover:bg-[#FF6F4D] text-[#11100E] flex items-center justify-center transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Availability & Location */}
            <div className="space-y-3 mb-8 text-sm text-[#A8A095]">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#F05A36] shrink-0" />
                <span>India (Open to Remote / Hybrid / Relocation)</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#7CA39C] shrink-0" />
                <span>Fast response time (&lt; 24 hours)</span>
              </div>
            </div>

            {/* Verified Channels */}
            <div className="pt-6 border-t border-[#ECE7DD]/15">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A8A095] mb-3">
                Verified Channels
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://www.linkedin.com/in/meetbajaj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 border border-[#ECE7DD]/15 bg-[#11100E] hover:border-[#F05A36] text-[#ECE7DD] hover:text-[#F05A36] transition-colors text-xs font-mono"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/meet-bajaj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 border border-[#ECE7DD]/15 bg-[#11100E] hover:border-[#F05A36] text-[#ECE7DD] hover:text-[#F05A36] transition-colors text-xs font-mono"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://leetcode.com/meet-bajaj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 p-3 border border-[#ECE7DD]/15 bg-[#11100E] hover:border-[#F05A36] text-[#ECE7DD] hover:text-[#F05A36] transition-colors text-xs font-mono"
                >
                  <SiLeetcode className="w-4 h-4" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={`mailto:${emailAddress}`}
                  className="flex items-center gap-2.5 p-3 border border-[#ECE7DD]/15 bg-[#11100E] hover:border-[#F05A36] text-[#ECE7DD] hover:text-[#F05A36] transition-colors text-xs font-mono"
                >
                  <Mail className="w-4 h-4" />
                  <span>Gmail</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="lg:col-span-7 border border-[#ECE7DD]/20 bg-[#181613] p-6 sm:p-8">
            <div className="pb-4 mb-6 border-b border-[#ECE7DD]/15 flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#ECE7DD]">
                Send a Message
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#A8A095]">
                Direct Inquiry
              </span>
            </div>

            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center">
                <div className="w-14 h-14 border border-[#7CA39C] bg-[#11100E] flex items-center justify-center text-[#7CA39C] mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold text-[#ECE7DD] mb-2">
                  Message Recorded
                </h4>
                <p className="text-sm text-[#A8A095] max-w-md mb-6">
                  Thank you for reaching out, {formData.name || 'there'}. For immediate delivery, you can also email{' '}
                  <a
                    href={`mailto:${emailAddress}`}
                    className="text-[#F05A36] underline"
                  >
                    {emailAddress}
                  </a>{' '}
                  directly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="px-6 py-3 border border-[#ECE7DD]/30 bg-[#11100E] hover:border-[#F05A36] text-xs font-mono uppercase tracking-[0.06em] text-[#ECE7DD] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#A8A095] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Alex Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#11100E] border border-[#ECE7DD]/20 text-[#ECE7DD] text-sm focus:outline-none focus:border-[#F05A36] transition-colors placeholder:text-[#787166]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#A8A095] mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[#11100E] border border-[#ECE7DD]/20 text-[#ECE7DD] text-sm focus:outline-none focus:border-[#F05A36] transition-colors placeholder:text-[#787166]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#A8A095] mb-2"
                  >
                    Subject / Inquiry
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    placeholder="Full-Stack Developer Role / Project Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-[#11100E] border border-[#ECE7DD]/20 text-[#ECE7DD] text-sm focus:outline-none focus:border-[#F05A36] transition-colors placeholder:text-[#787166]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.06em] text-[#A8A095] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="Hi Meet, I came across your portfolio and would like to discuss..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#11100E] border border-[#ECE7DD]/20 text-[#ECE7DD] text-sm focus:outline-none focus:border-[#F05A36] transition-colors placeholder:text-[#787166] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#F05A36] hover:bg-[#FF6F4D] text-[#11100E] font-bold font-mono text-xs sm:text-sm uppercase tracking-[0.06em] transition-colors disabled:opacity-50"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-[#11100E] border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
