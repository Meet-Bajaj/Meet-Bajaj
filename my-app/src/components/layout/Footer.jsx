import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#11100E] py-10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#A8A095]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-6 h-6 bg-[#F05A36] text-[#11100E] font-display text-[11px]">
            MB
          </span>
          <span className="text-[#ECE7DD] font-semibold">Meet Bajaj</span>
          <span>·</span>
          <span>B.Tech CSE · Geeta University</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://github.com/meet-bajaj"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F05A36] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/meetbajaj/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F05A36] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://leetcode.com/meet-bajaj/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F05A36] transition-colors"
          >
            LeetCode
          </a>
          <a
            href="mailto:meetbajaj005@gmail.com"
            className="hover:text-[#F05A36] transition-colors"
          >
            meetbajaj005@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
