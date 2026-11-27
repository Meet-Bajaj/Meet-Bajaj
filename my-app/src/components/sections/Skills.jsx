import React, { useState } from 'react';
import {
  SiBootstrap,
  SiC,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';

const CATEGORIES = [
  { id: 'all', label: 'All Technologies' },
  { id: 'backend', label: 'Backend & Databases' },
  { id: 'frontend', label: 'Frontend Architecture' },
  { id: 'languages', label: 'Languages' },
  { id: 'tools', label: 'Tools & DevOps' },
];

const ALL_SKILLS = [
  // Backend & Database
  { name: 'Node.js', category: 'backend', role: 'Runtime', icon: <SiNodedotjs className="text-[#68A063]" />, desc: 'Event-driven, asynchronous backend architectures' },
  { name: 'Express.js', category: 'backend', role: 'API Framework', icon: <SiExpress className="text-[#ECE7DD]" />, desc: 'Modular REST endpoints and secure middleware' },
  { name: 'NestJS', category: 'backend', role: 'Enterprise TS', icon: <SiNestjs className="text-[#E0234E]" />, desc: 'Structured, dependency-injected enterprise services' },
  { name: 'PostgreSQL', category: 'backend', role: 'Relational DB', icon: <SiPostgresql className="text-[#6BA4D9]" />, desc: 'Complex relational schemas, indices & optimized queries' },
  { name: 'Prisma ORM', category: 'backend', role: 'Type-Safe ORM', icon: <SiPrisma className="text-[#7CA39C]" />, desc: 'Type-safe database modeling, migrations & relations' },
  { name: 'MongoDB', category: 'backend', role: 'NoSQL Document', icon: <SiMongodb className="text-[#47A248]" />, desc: 'Flexible document modeling & aggregation pipelines' },
  { name: 'Redis', category: 'backend', role: 'In-Memory Cache', icon: <SiRedis className="text-[#DC382D]" />, desc: 'Sub-millisecond caching & session state acceleration' },

  // Frontend
  { name: 'React.js', category: 'frontend', role: 'Core UI', icon: <SiReact className="text-[#61DAFB]" />, desc: 'Component lifecycle, hooks & state architecture' },
  { name: 'Next.js', category: 'frontend', role: 'Full-Stack React', icon: <SiNextdotjs className="text-[#ECE7DD]" />, desc: 'Server components, App Router, SSR & API routes' },
  { name: 'Tailwind CSS', category: 'frontend', role: 'Design System', icon: <SiTailwindcss className="text-[#38BDF8]" />, desc: 'Responsive utility styling and bespoke micro-interactions' },
  { name: 'TypeScript', category: 'frontend', role: 'Type Safety', icon: <SiTypescript className="text-[#3178C6]" />, desc: 'Strict typing, interfaces, generics & clean contracts' },
  { name: 'JavaScript (ES6+)', category: 'frontend', role: 'Language Core', icon: <SiJavascript className="text-[#F7DF1E]" />, desc: 'Asynchronous event loop, closures, modern ES features' },
  { name: 'HTML5 & CSS3', category: 'frontend', role: 'Web Standards', icon: <SiHtml5 className="text-[#E34F26]" />, desc: 'Semantic tags, responsive flex/grid & custom animations' },
  { name: 'Bootstrap', category: 'frontend', role: 'Grid Prototyping', icon: <SiBootstrap className="text-[#9E7BFF]" />, desc: 'Rapid prototyping and mobile-first layouts' },
  { name: 'Figma', category: 'frontend', role: 'UI/UX Design', icon: <SiFigma className="text-[#F24E1E]" />, desc: 'Wireframing, interactive prototypes & design tokens' },

  // Programming Languages
  { name: 'C++', category: 'languages', role: 'DSA & Algorithms', icon: <SiCplusplus className="text-[#4D94D4]" />, desc: 'Primary competitive programming and data structures language' },
  { name: 'C', category: 'languages', role: 'Systems Basics', icon: <SiC className="text-[#A8B9CC]" />, desc: 'Memory pointers, manual allocation & systems foundations' },
  { name: 'Python', category: 'languages', role: 'Scripting & Logic', icon: <SiPython className="text-[#5BA4DF]" />, desc: 'Scripting, algorithm implementations & automation' },
  { name: 'Java', category: 'languages', role: 'OOP Foundations', icon: <FaJava className="text-[#ED8B00]" />, desc: 'Object-oriented programming and class hierarchies' },

  // Tools & DevOps
  { name: 'Git', category: 'tools', role: 'Version Control', icon: <SiGit className="text-[#F05032]" />, desc: 'Branching strategies, rebase workflows & commit hygiene' },
  { name: 'GitHub', category: 'tools', role: 'Collaboration', icon: <SiGithub className="text-[#ECE7DD]" />, desc: 'CI/CD workflows, open-source repositories & PR reviews' },
  { name: 'Docker', category: 'tools', role: 'Containers', icon: <SiDocker className="text-[#2496ED]" />, desc: 'Containerization, multi-stage builds & environment consistency' },
  { name: 'VS Code', category: 'tools', role: 'Primary Editor', icon: <VscVscode className="text-[#36A3F5]" />, desc: 'Debugging, remote development & extensions' },
  { name: 'Postman', category: 'tools', role: 'API Testing', icon: <SiPostman className="text-[#FF6C37]" />, desc: 'Endpoint validation, automated testing & mock servers' },
  { name: 'Linux', category: 'tools', role: 'Environments', icon: <SiLinux className="text-[#FCC624]" />, desc: 'Bash scripting, server navigation & CLI tooling' },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? ALL_SKILLS
      : ALL_SKILLS.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="border-b border-[#ECE7DD]/20 py-20 sm:py-28">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col gap-6 pb-10 border-b border-[#ECE7DD]/20">
          <div>
            <h2
              className="font-display uppercase text-[#ECE7DD] tracking-[-0.03em] leading-[0.98]"
              style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
            >
              Technologies &amp; Engineering Stack
            </h2>
            <p className="mt-3 text-[#A8A095] max-w-[60ch] text-base">
              A focused, production-tested toolkit across full-stack web engineering, databases, algorithms, and DevOps tooling.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2.5 text-xs font-mono uppercase tracking-[0.05em] border transition-colors ${
                    active
                      ? 'bg-[#F05A36] border-[#F05A36] text-[#11100E] font-bold'
                      : 'bg-[#181613] border-[#ECE7DD]/20 text-[#A8A095] hover:border-[#ECE7DD]/50 hover:text-[#ECE7DD]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Ruled Spec Matrix */}
        <div className="mt-10 border-t border-l border-[#ECE7DD]/20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {filteredSkills.map((skill, idx) => (
            <div
              key={skill.name}
              className="border-r border-b border-[#ECE7DD]/20 bg-[#181613] hover:bg-[#211E1A] transition-colors p-5 flex flex-col justify-between gap-4 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 border border-[#ECE7DD]/15 bg-[#11100E] flex items-center justify-center text-xl">
                    {skill.icon}
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#7CA39C] tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · {skill.role}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#ECE7DD] group-hover:text-[#F05A36] transition-colors">
                  {skill.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#A8A095] leading-relaxed">
                  {skill.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#ECE7DD]/10 flex items-center justify-between font-mono text-[11px] text-[#A8A095]">
                <span className="capitalize">{skill.category}</span>
                <span className="text-[#7CA39C]">Production Ready</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
