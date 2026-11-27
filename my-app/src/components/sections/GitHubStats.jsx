import React from 'react';
import { Activity, ExternalLink, Flame, Github } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';

export default function GitHubStats() {
  return (
    <section id="stats" className="border-b border-[#ECE7DD]/20 py-20 sm:py-28">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#ECE7DD]/20">
          <h2
            className="font-display uppercase text-[#ECE7DD] tracking-[-0.03em] leading-[0.98]"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
          >
            Engineering Activity &amp; Algorithmic Practice
          </h2>
          <p className="mt-3 text-[#A8A095] max-w-[62ch] text-base">
            Consistent dedication to open-source shipping, commit hygiene, and competitive algorithmic problem solving.
          </p>
        </div>

        {/* Bilateral 12-Column Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: GitHub & LeetCode Profiles */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* GitHub Profile */}
            <div className="border border-[#ECE7DD]/20 bg-[#181613] p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 border border-[#ECE7DD]/25 bg-[#11100E] flex items-center justify-center text-[#ECE7DD]">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#ECE7DD]">@meet-bajaj</h3>
                    <p className="text-xs font-mono text-[#F05A36]">
                      github.com/meet-bajaj
                    </p>
                  </div>
                </div>
                <a
                  href="https://github.com/meet-bajaj"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open GitHub Profile"
                  className="w-10 h-10 border border-[#ECE7DD]/25 bg-[#11100E] hover:border-[#F05A36] hover:text-[#F05A36] flex items-center justify-center text-[#ECE7DD] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-2 border border-[#ECE7DD]/15 divide-x divide-[#ECE7DD]/15 mb-5 bg-[#11100E]">
                <div className="p-4">
                  <span className="block font-mono text-[11px] uppercase text-[#A8A095] mb-1">
                    Status
                  </span>
                  <span className="text-lg font-bold text-[#ECE7DD]">Active</span>
                </div>
                <div className="p-4">
                  <span className="block font-mono text-[11px] uppercase text-[#A8A095] mb-1">
                    Ecosystem
                  </span>
                  <span className="text-lg font-bold text-[#7CA39C]">Full-Stack</span>
                </div>
              </div>

              <p className="text-sm text-[#A8A095] leading-relaxed">
                Consistently committing to open-source repositories, maintaining full-stack web applications, and experimenting with modern backend and database stacks.
              </p>
            </div>

            {/* LeetCode Profile */}
            <div className="border border-[#ECE7DD]/20 bg-[#181613] p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 border border-[#FFA116]/40 bg-[#11100E] flex items-center justify-center text-[#FFA116]">
                    <SiLeetcode className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#ECE7DD]">LeetCode Profile</h3>
                    <p className="text-xs font-mono text-[#FFA116]">@meet-bajaj</p>
                  </div>
                </div>
                <a
                  href="https://leetcode.com/meet-bajaj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LeetCode Profile"
                  className="w-10 h-10 border border-[#ECE7DD]/25 bg-[#11100E] hover:border-[#FFA116] hover:text-[#FFA116] flex items-center justify-center text-[#ECE7DD] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="space-y-2.5 mb-6">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#A8A095]">Data Structures Mastery</span>
                  <span className="text-[#7CA39C]">Coding Blocks Certified</span>
                </div>
                <div className="w-full h-2 bg-[#11100E] border border-[#ECE7DD]/15">
                  <div className="h-full w-[88%] bg-[#F05A36]" />
                </div>
              </div>

              <a
                href="https://leetcode.com/meet-bajaj/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 border border-[#FFA116]/60 bg-[#11100E] hover:bg-[#FFA116] hover:text-[#11100E] text-[#FFA116] font-mono text-xs font-bold uppercase tracking-[0.06em] transition-colors"
              >
                <SiLeetcode className="w-4 h-4" />
                <span>Explore LeetCode Profile</span>
              </a>
            </div>
          </div>

          {/* Right Column: Live GitHub Activity Embeds */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="border border-[#ECE7DD]/20 bg-[#181613] p-6">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#ECE7DD]/15 font-mono text-xs">
                <span className="inline-flex items-center gap-2 text-[#F05A36] uppercase tracking-[0.06em]">
                  <Flame className="w-4 h-4" />
                  GitHub Activity Streak
                </span>
                <span className="text-[#A8A095]">Live Metric</span>
              </div>

              <div className="w-full overflow-hidden border border-[#ECE7DD]/15 bg-[#11100E] p-3 min-h-[170px] flex items-center justify-center">
                <img
                  src="https://github-readme-streak-stats.herokuapp.com?user=meet-bajaj&theme=git-dark&hide_border=true&card_width=700&background=11100E"
                  alt="Meet Bajaj GitHub Streak"
                  className="w-full max-w-xl h-auto object-contain"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    if (e.currentTarget.nextSibling) {
                      e.currentTarget.nextSibling.style.display = 'block';
                    }
                  }}
                />
                <div className="hidden text-xs font-mono text-[#A8A095] py-8 text-center">
                  GitHub streak stats offline. View activity directly at{' '}
                  <a
                    href="https://github.com/meet-bajaj"
                    className="text-[#F05A36] underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/meet-bajaj
                  </a>
                  .
                </div>
              </div>
            </div>

            <div className="border border-[#ECE7DD]/20 bg-[#181613] p-6">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#ECE7DD]/15 font-mono text-xs">
                <span className="inline-flex items-center gap-2 text-[#7CA39C] uppercase tracking-[0.06em]">
                  <Activity className="w-4 h-4" />
                  Profile Metrics Overview
                </span>
                <span className="text-[#A8A095]">Live Summary</span>
              </div>

              <div className="w-full overflow-hidden border border-[#ECE7DD]/15 bg-[#11100E] p-3 min-h-[170px] flex items-center justify-center">
                <img
                  src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=meet-bajaj&theme=highcontrast&title_color=f05033&text_color=a8a095&bg_color=11100e&icon_color=ece7dd&chart_color=f05a36"
                  alt="Meet Bajaj Profile Details"
                  className="w-full max-w-xl h-auto object-contain"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    if (e.currentTarget.nextSibling) {
                      e.currentTarget.nextSibling.style.display = 'block';
                    }
                  }}
                />
                <div className="hidden text-xs font-mono text-[#A8A095] py-8 text-center">
                  Profile details card offline. View full stats directly on{' '}
                  <a
                    href="https://github.com/meet-bajaj"
                    className="text-[#F05A36] underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  .
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
