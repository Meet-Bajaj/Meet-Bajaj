import React from 'react';
import {
  CheckCircle2,
  Code,
  Cpu,
  ExternalLink,
  GraduationCap,
  Sparkles,
  Terminal,
} from 'lucide-react';

const EXPERIENCE_ITEMS = [
  {
    index: '01',
    role: 'Platform & Open-Source Contributor',
    company: 'Softricity (Jaihindresult.com & Castiva.in)',
    period: 'June 2026 – July 2026',
    description:
      'Contributed to high-traffic production web architectures for Jaihindresult.com (exam results & updates engine) and Castiva.in (talentverse recruitment ecosystem). Focused on responsive UI rendering, client state management, and reliable REST integrations.',
    links: [
      { label: 'Jai-Hind-Result Repo', url: 'https://github.com/Softricity/Jai-Hind-Result' },
      { label: 'Talentverse Repo', url: 'https://github.com/Softricity/talentverse' },
    ],
    tags: ['Full-Stack', 'React', 'Node.js', 'Production CI'],
  },
  {
    index: '02',
    role: 'Advanced Data Structures & Algorithms',
    company: 'Coding Blocks (Pitampura, Delhi)',
    period: 'February 2025 – March 2025',
    description:
      'In-depth algorithmic mastery covering Dynamic Programming, Graph Theory (BFS, DFS, Dijkstra, MST), Trees (BST, Segment Trees), Bit Manipulation, and Backtracking. Applied to competitive programming problems.',
    links: [{ label: 'LeetCode Profile', url: 'https://leetcode.com/meet-bajaj/' }],
    tags: ['C++', 'Graphs', 'Dynamic Programming', 'Trees'],
  },
  {
    index: '03',
    role: 'Foundations in Data Structures & Problem Solving',
    company: 'Coding Blocks (Pitampura, Delhi)',
    period: 'June 2024 – July 2024',
    description:
      'Rigorous training in core problem solving: algorithmic time & space complexity, recursion, pointers, linked lists, stacks, queues, and divide-and-conquer searching and sorting algorithms.',
    links: [],
    tags: ['C++', 'Algorithms', 'Time Complexity', 'Recursion'],
  },
];

const CORE_FOCUS = [
  {
    title: 'Full-Stack Development',
    desc: 'Architecting resilient MERN, Next.js & NestJS systems with scalable REST APIs.',
    icon: Cpu,
  },
  {
    title: 'Data Structures & Algorithms',
    desc: 'Continuous competitive problem solving and optimizing time/space complexity.',
    icon: Terminal,
  },
  {
    title: 'Modern Database Engineering',
    desc: 'Schema design & query optimization with PostgreSQL, Prisma ORM, MongoDB, and Redis.',
    icon: Code,
  },
  {
    title: 'Creative UI/UX & Interaction',
    desc: 'Engineering responsive web interfaces with purposeful micro-interactions.',
    icon: Sparkles,
  },
];

export default function AboutMe() {
  return (
    <section id="about" className="border-b border-[#ECE7DD]/20 py-20 sm:py-28">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="pb-10 border-b border-[#ECE7DD]/20">
          <h2
            className="font-display uppercase text-[#ECE7DD] tracking-[-0.03em] leading-[0.98]"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
          >
            Engineer. Problem Solver. Builder.
          </h2>
          <p className="mt-3 text-[#A8A095] max-w-[62ch] text-base">
            Transforming concepts into performant, real-world software products with end-to-end engineering craft.
          </p>
        </div>

        {/* Bilateral 12-Column Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Candidate Profile & Core Focus */}
          <div className="lg:col-span-5 border border-[#ECE7DD]/20 bg-[#181613]">
            {/* Profile Header */}
            <div className="p-6 sm:p-8 border-b border-[#ECE7DD]/15">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#F05A36] text-[#11100E] flex items-center justify-center font-display text-2xl shrink-0">
                  MB
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#ECE7DD]">Meet Bajaj</h3>
                  <p className="text-sm font-mono text-[#F05A36]">
                    B.Tech Computer Science
                  </p>
                  <p className="text-xs font-mono text-[#A8A095] mt-0.5 tabular-nums">
                    Geeta University · 2023–2027
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#A8A095] leading-relaxed mb-6">
                I am a Computer Science Engineering student and Full-Stack Developer driven by turning ideas into robust digital products. I work across the stack — from frontend interfaces and APIs to databases and system architecture — while continuously improving my problem-solving skills through Data Structures &amp; Algorithms.
              </p>

              <ul className="space-y-2.5 text-sm text-[#ECE7DD]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F05A36] shrink-0 mt-0.5" />
                  <span>B.Tech Computer Science Engineering student at Geeta University</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F05A36] shrink-0 mt-0.5" />
                  <span>Full-Stack Developer focused on MERN, Next.js &amp; NestJS</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F05A36] shrink-0 mt-0.5" />
                  <span>Active Data Structures &amp; Algorithms practitioner</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F05A36] shrink-0 mt-0.5" />
                  <span>Exploring PostgreSQL, Prisma, Flutter &amp; modern DevOps</span>
                </li>
              </ul>
            </div>

            {/* 2x2 Ruled Core Focus Grid (no nested cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#ECE7DD]/15">
              {CORE_FOCUS.map((focus, idx) => {
                const Icon = focus.icon;
                return (
                  <div
                    key={focus.title}
                    className={`p-5 ${idx >= 2 ? 'sm:border-t sm:border-[#ECE7DD]/15' : ''} ${
                      idx % 2 === 0 ? 'sm:border-r-0' : ''
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#F05A36] mb-2.5" />
                    <h4 className="text-sm font-bold text-[#ECE7DD] mb-1">
                      {focus.title}
                    </h4>
                    <p className="text-xs text-[#A8A095] leading-relaxed">
                      {focus.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Education Footer Strip */}
            <div className="px-6 py-4 border-t border-[#ECE7DD]/15 bg-[#141210] flex items-center justify-between text-xs font-mono">
              <span className="inline-flex items-center gap-2 text-[#ECE7DD]">
                <GraduationCap className="w-4 h-4 text-[#7CA39C]" />
                Geeta University
              </span>
              <span className="text-[#7CA39C] tabular-nums">2023 – 2027</span>
            </div>
          </div>

          {/* Right Column: Experience & Training Journey */}
          <div className="lg:col-span-7 border border-[#ECE7DD]/20 bg-[#181613]">
            <div className="px-6 sm:px-8 py-5 border-b border-[#ECE7DD]/20 flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#ECE7DD]">
                Experience &amp; Training Journey
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7CA39C] border border-[#7CA39C]/40 px-2.5 py-1">
                Verified Record
              </span>
            </div>

            <div className="divide-y divide-[#ECE7DD]/15">
              {EXPERIENCE_ITEMS.map((item) => (
                <div
                  key={item.index}
                  className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 hover:bg-[#211E1A]/60 transition-colors"
                >
                  {/* Margin Index Column */}
                  <div className="sm:col-span-2 flex sm:flex-col justify-between sm:justify-start gap-2">
                    <span className="font-mono text-sm font-bold text-[#F05A36] tabular-nums">
                      {item.index}
                    </span>
                    <span className="font-mono text-[11px] text-[#A8A095] tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  {/* Details Column */}
                  <div className="sm:col-span-10">
                    <h4 className="text-lg font-bold text-[#ECE7DD]">
                      {item.role}
                    </h4>
                    <p className="text-sm font-mono text-[#7CA39C] mt-0.5 mb-3">
                      {item.company}
                    </p>
                    <p className="text-sm text-[#A8A095] leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {item.links.length > 0 && (
                      <div className="flex flex-wrap gap-2.5 mb-4">
                        {item.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ECE7DD] hover:text-[#F05A36] border border-[#ECE7DD]/25 hover:border-[#F05A36] bg-[#11100E] px-3 py-1.5 transition-colors"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] px-2.5 py-0.5 border border-[#ECE7DD]/12 bg-[#11100E] text-[#A8A095]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
