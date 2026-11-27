import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Github, Linkedin } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';

const SPEC_ROWS = [
  { key: 'Role', value: 'Full-Stack Engineer' },
  { key: 'Architecture', value: 'MERN · Next.js · NestJS' },
  { key: 'Databases', value: 'PostgreSQL · Prisma · Redis' },
  { key: 'Production', value: 'Softricity Contributor' },
  { key: 'Algorithms', value: 'Coding Blocks DSA (C++)' },
];

const FEATURED_STRIP = [
  {
    index: '01',
    type: 'LIVE DEPLOYMENT',
    title: 'Ochi Designs Clone',
    meta: 'React.js · Tailwind · Framer Motion · Vercel',
    href: '#projects',
  },
  {
    index: '02',
    type: 'FULL-STACK SYSTEM',
    title: 'Yaatra — Travel Ecosystem',
    meta: 'MERN Stack · Next.js · MongoDB · Express',
    href: '#projects',
  },
  {
    index: '03',
    type: 'PRODUCTION CONTRIBUTION',
    title: 'Softricity (Jaihindresult & Castiva)',
    meta: 'React · Node.js · Production CI · Jun–Jul 2026',
    href: '#about',
  },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const email = 'meetbajaj005@gmail.com';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="introduction"
      className="dossier-enter border-b border-[#ECE7DD]/20 bg-[#11100E]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Main 3-Column Ruled Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#ECE7DD]/20">
          {/* Left Margin Column (Desktop) */}
          <div className="hidden lg:flex lg:col-span-1 border-r border-[#ECE7DD]/15 py-10 items-center justify-center">
            <span
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7CA39C] whitespace-nowrap select-none tabular-nums"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              B.TECH CSE · GEETA UNIVERSITY · 2023–2027
            </span>
          </div>

          {/* Center Primary Statement */}
          <div className="lg:col-span-7 py-8 sm:py-14 lg:py-16 lg:pr-10 lg:pl-8 flex flex-col justify-between">
            <div>
              <h1
                className="font-display uppercase text-[#ECE7DD] tracking-[-0.04em] leading-[0.9] break-words"
                style={{ fontSize: 'clamp(3.25rem, 8.2vw, 6.5rem)' }}
              >
                Meet
                <br />
                Bajaj
              </h1>

              <p className="mt-6 text-lg sm:text-xl font-semibold text-[#F05A36] tracking-[-0.01em]">
                Building Ideas Into Digital Experiences
              </p>

              <p className="mt-3 text-base sm:text-lg text-[#A8A095] max-w-[62ch] leading-relaxed">
                Computer Science Engineering student at{' '}
                <span className="text-[#ECE7DD] font-medium">Geeta University</span>.
                Crafting scalable MERN, Next.js &amp; NestJS web architectures, resilient
                backend services, and high-performance frontend interfaces.
              </p>
            </div>

            {/* Primary Actions & Verified Profiles */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F05A36] hover:bg-[#FF6F4D] text-[#11100E] font-bold text-xs sm:text-sm uppercase tracking-[0.06em] transition-colors"
              >
                <span>Inspect Selected Works</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 border border-[#ECE7DD]/30 hover:border-[#F05A36] bg-[#181613] text-[#ECE7DD] text-xs sm:text-sm font-mono transition-colors"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#7CA39C]" />
                    <span className="text-[#7CA39C]">Copied {email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#A8A095]" />
                    <span>{email}</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2 ml-0 sm:ml-2">
                <a
                  href="https://github.com/meet-bajaj"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#ECE7DD]/20 bg-[#181613] text-[#ECE7DD] hover:border-[#F05A36] hover:text-[#F05A36] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/meetbajaj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#ECE7DD]/20 bg-[#181613] text-[#ECE7DD] hover:border-[#F05A36] hover:text-[#F05A36] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://leetcode.com/meet-bajaj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode Profile"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#ECE7DD]/20 bg-[#181613] text-[#ECE7DD] hover:border-[#F05A36] hover:text-[#F05A36] transition-colors"
                >
                  <SiLeetcode className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Technical Spec Sheet */}
          <aside
            aria-label="Engineering Specifications"
            className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#ECE7DD]/15 py-8 lg:py-16 lg:pl-8 flex flex-col justify-center"
          >
            <div className="border border-[#ECE7DD]/25 bg-[#181613]">
              <div className="px-5 py-3 border-b border-[#ECE7DD]/20 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A8A095]">
                  Technical Brief
                </span>
                <span className="font-mono text-[11px] text-[#7CA39C] tabular-nums">
                  2023–2027
                </span>
              </div>
              <dl className="divide-y divide-[#ECE7DD]/12">
                {SPEC_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="px-5 py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#A8A095] shrink-0">
                      {row.key}
                    </dt>
                    <dd className="text-sm font-semibold text-[#ECE7DD] text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {/* Bottom 3-Column Featured Proof Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ECE7DD]/20">
          {FEATURED_STRIP.map((item) => (
            <a
              key={item.index}
              href={item.href}
              className="group py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-3 hover:bg-[#181613]/70 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#F05A36] tabular-nums">
                  {item.index} / {item.type}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#A8A095] group-hover:text-[#F05A36] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div>
                <div className="text-lg font-bold text-[#ECE7DD] group-hover:text-[#F05A36] transition-colors">
                  {item.title}
                </div>
                <div className="mt-1 text-xs font-mono text-[#A8A095]">
                  {item.meta}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
