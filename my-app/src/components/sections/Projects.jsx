import React, { useState } from 'react';
import { ArrowUpRight, FolderGit2, Github } from 'lucide-react';

const PROJECTS = [
  {
    id: 'ochi-designs',
    index: '01',
    title: 'Ochi Designs Clone',
    category: 'web',
    categoryLabel: 'UI & Agency Clone',
    featured: true,
    description:
      'A pixel-perfect clone of the award-winning Ochi Designs agency webpage. Features custom eye-tracking physics, magnetic button dynamics, smooth scroll velocity, and clean editorial typography.',
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Locomotive'],
    liveUrl: 'https://ochi-designes.vercel.app/',
    githubUrl: 'https://github.com/Meet-Bajaj/Ochi-Designes',
    previewType: 'ochi',
  },
  {
    id: 'quiz-app',
    index: '02',
    title: 'Dynamic Quiz Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    featured: true,
    description:
      'Comprehensive quiz web application featuring real-time question countdowns, category filters, instant scoring algorithms, and detailed performance breakdown.',
    tech: ['React.js', 'Node.js', 'Express.js', 'CSS Modules'],
    liveUrl: null,
    githubUrl: 'https://github.com/Meet-Bajaj/Quiz-App',
    previewType: 'quiz',
  },
  {
    id: 'yaatra',
    index: '03',
    title: 'Yaatra - Travel Ecosystem',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    featured: true,
    description:
      'Full-stack travel booking and tour exploration platform engineered on MERN architecture. Designed with secure database schemas, destination filtering, and streamlined booking workflows.',
    tech: ['MERN Stack', 'Next.js', 'MongoDB', 'Express', 'Node.js'],
    liveUrl: null,
    githubUrl: 'https://github.com/Meet-Bajaj/Yaatra',
    previewType: 'yaatra',
  },
  {
    id: 'calculator',
    index: '04',
    title: 'Neon Matrix Calculator',
    category: 'mini',
    categoryLabel: 'Mini App',
    featured: false,
    description:
      'A responsive digital calculator application featuring keyboard shortcut listeners, evaluation history logs, error boundaries, and tactile obsidian glass buttons.',
    tech: ['JavaScript (ES6)', 'HTML5', 'CSS3 Grid', 'Glassmorphism'],
    liveUrl: 'https://meet-bajaj.github.io/Calculator/',
    githubUrl: 'https://github.com/Meet-Bajaj/Calculator',
    previewType: 'calculator',
  },
  {
    id: 'tic-tac-toe',
    index: '05',
    title: 'Interactive Tic-Tac-Toe',
    category: 'mini',
    categoryLabel: 'Mini App',
    featured: false,
    description:
      'Classic interactive board game built with modern JavaScript. Features multi-round score persistence, win-condition vector highlights, and an intelligent computer opponent mode.',
    tech: ['JavaScript', 'HTML5', 'CSS3 Animations', 'Game Logic'],
    liveUrl: 'https://meet-bajaj.github.io/Tic-Tac-Toe/',
    githubUrl: 'https://github.com/Meet-Bajaj/Tic-Tac-Toe',
    previewType: 'tictactoe',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Projects', count: 5 },
  { id: 'featured', label: 'Featured Work', count: 3 },
  { id: 'fullstack', label: 'Full-Stack & Backend', count: 2 },
  { id: 'web', label: 'UI & Agency Clones', count: 1 },
  { id: 'mini', label: 'Mini Applications', count: 2 },
];

function ProjectSchematic({ type }) {
  if (type === 'ochi') {
    return (
      <div className="flex items-center justify-center gap-5">
        <div className="w-16 h-16 rounded-full border-2 border-[#ECE7DD] bg-[#11100E] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-[#ECE7DD] flex items-center justify-center relative">
            <div className="w-3 h-3 rounded-full bg-[#F05A36] absolute top-1 right-1" />
          </div>
        </div>
        <div className="w-16 h-16 rounded-full border-2 border-[#ECE7DD] bg-[#11100E] flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-[#ECE7DD] flex items-center justify-center relative">
            <div className="w-3 h-3 rounded-full bg-[#F05A36] absolute top-1 right-1" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'quiz') {
    return (
      <div className="w-full max-w-[260px] space-y-2 font-mono">
        <div className="border border-[#ECE7DD]/25 bg-[#11100E] px-3 py-2 flex items-center justify-between text-xs">
          <span className="text-[#ECE7DD]">QuickSort Avg?</span>
          <span className="text-[#F05A36] tabular-nums">00:45</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="border border-[#F05A36] bg-[#F05A36]/15 text-[#ECE7DD] py-1.5 text-center font-semibold">
            O(N log N)
          </div>
          <div className="border border-[#ECE7DD]/15 bg-[#11100E] text-[#A8A095] py-1.5 text-center">
            O(N²)
          </div>
        </div>
      </div>
    );
  }

  if (type === 'yaatra') {
    return (
      <div className="flex flex-col items-center text-center gap-2">
        <div className="w-11 h-11 border border-[#7CA39C]/60 bg-[#11100E] flex items-center justify-center text-[#7CA39C]">
          <FolderGit2 className="w-5 h-5" />
        </div>
        <div className="font-mono text-xs tracking-[0.06em] uppercase text-[#ECE7DD]">
          YAATRA ITINERARY CORE
        </div>
        <div className="font-mono text-[11px] text-[#A8A095]">
          MERN Booking &amp; Exploration System
        </div>
      </div>
    );
  }

  if (type === 'calculator') {
    return (
      <div className="w-36 border border-[#ECE7DD]/25 bg-[#11100E] p-2.5 font-mono">
        <div className="border border-[#ECE7DD]/15 bg-[#181613] px-2 py-1 text-right text-[11px] text-[#F05A36] tabular-nums mb-2">
          2048 × 42 = 86016
        </div>
        <div className="grid grid-cols-4 gap-1 text-[10px] text-center text-[#A8A095]">
          {['7', '8', '9', '÷', '4', '5', '6', '×'].map((k) => (
            <span
              key={k}
              className={`py-1 border border-[#ECE7DD]/12 ${
                k === '÷' || k === '×' ? 'text-[#F05A36] bg-[#F05A36]/10' : 'bg-[#181613]'
              }`}
            >
              {k}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-28 h-28 grid grid-cols-3 gap-1 p-1.5 border border-[#ECE7DD]/25 bg-[#11100E] font-mono text-sm font-bold">
      {['X', 'O', 'X', 'O', 'X', '', 'X', 'O', ''].map((cell, i) => (
        <div
          key={i}
          className={`flex items-center justify-center border border-[#ECE7DD]/12 ${
            i === 4 || i === 6
              ? 'bg-[#F05A36]/20 border-[#F05A36]/60 text-[#F05A36]'
              : cell === 'O'
              ? 'text-[#7CA39C] bg-[#181613]'
              : 'text-[#ECE7DD] bg-[#181613]'
          }`}
        >
          {cell}
        </div>
      ))}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : filter === 'featured'
      ? PROJECTS.filter((p) => p.featured)
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="border-b border-[#ECE7DD]/20 py-20 sm:py-28">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading + Filter Controls */}
        <div className="flex flex-col gap-6 pb-10 border-b border-[#ECE7DD]/20">
          <div>
            <h2
              className="font-display uppercase text-[#ECE7DD] tracking-[-0.03em] leading-[0.98]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
            >
              Production Systems &amp; Selected Works
            </h2>
            <p className="mt-3 text-[#A8A095] max-w-[60ch] text-base">
              Full-stack web applications, agency-grade UI implementations, and algorithmic mini-apps with public source code.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-[0.05em] border transition-colors ${
                    active
                      ? 'bg-[#F05A36] border-[#F05A36] text-[#11100E] font-bold'
                      : 'bg-[#181613] border-[#ECE7DD]/20 text-[#A8A095] hover:border-[#ECE7DD]/50 hover:text-[#ECE7DD]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="tabular-nums opacity-75">[{tab.count}]</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group border border-[#ECE7DD]/20 bg-[#181613] hover:border-[#F05A36]/70 transition-colors flex flex-col justify-between"
            >
              <div>
                {/* Top Index Bar */}
                <div className="px-5 py-3 border-b border-[#ECE7DD]/15 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.06em]">
                  <span className="text-[#F05A36] tabular-nums">
                    {project.index} · {project.categoryLabel}
                  </span>
                  {project.featured && (
                    <span className="text-[#7CA39C] border border-[#7CA39C]/40 px-2 py-0.5">
                      Featured
                    </span>
                  )}
                </div>

                {/* Schematic Preview Frame */}
                <div className="h-44 border-b border-[#ECE7DD]/15 bg-[#141210] flex items-center justify-center p-6">
                  <ProjectSchematic type={project.previewType} />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#ECE7DD] group-hover:text-[#F05A36] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A8A095] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tech & Actions */}
              <div className="px-6 pb-6">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-1 border border-[#ECE7DD]/15 bg-[#11100E] text-[#A8A095]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#ECE7DD]/15">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#F05A36] hover:bg-[#FF6F4D] text-[#11100E] font-bold text-xs font-mono uppercase tracking-[0.05em] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${
                      project.liveUrl ? 'px-4' : 'flex-1'
                    } inline-flex items-center justify-center gap-2 py-2.5 border border-[#ECE7DD]/25 bg-[#11100E] hover:border-[#ECE7DD] text-[#ECE7DD] font-mono text-xs uppercase tracking-[0.05em] transition-colors`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>{project.liveUrl ? 'Code' : 'View Repository'}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub Archive Strip */}
        <div className="mt-10 border border-[#ECE7DD]/20 bg-[#181613] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 border border-[#ECE7DD]/25 bg-[#11100E] flex items-center justify-center text-[#F05A36] shrink-0">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#ECE7DD]">
                Looking for more code?
              </h3>
              <p className="text-sm text-[#A8A095]">
                Explore 20+ repositories, forks, and competitive algorithm solutions on GitHub.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/Meet-Bajaj"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#F05A36] text-[#F05A36] hover:bg-[#F05A36] hover:text-[#11100E] font-mono text-xs font-bold uppercase tracking-[0.06em] transition-colors shrink-0"
          >
            <span>Visit @Meet-Bajaj</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
