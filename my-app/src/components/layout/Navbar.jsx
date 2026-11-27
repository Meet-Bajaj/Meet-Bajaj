import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { index: '01', label: 'Work', href: '#projects' },
  { index: '02', label: 'Experience', href: '#about' },
  { index: '03', label: 'Stack', href: '#skills' },
  { index: '04', label: 'Activity', href: '#stats' },
  { index: '05', label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#11100E]/95 backdrop-blur-sm border-b border-[#ECE7DD]/20">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6">
        {/* Brand Mark */}
        <a
          href="#introduction"
          className="inline-flex items-center gap-3 text-sm font-mono uppercase tracking-[0.08em] text-[#ECE7DD] hover:text-[#F05A36] transition-colors shrink-0"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 bg-[#F05A36] text-[#11100E] font-display text-xs tracking-tight">
            MB
          </span>
          <span className="font-semibold hidden sm:inline">Engineering Dossier</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-baseline gap-1.5 text-xs font-mono uppercase tracking-[0.06em] text-[#A8A095] hover:text-[#ECE7DD] transition-colors py-2"
            >
              <span className="text-[#F05A36] tabular-nums">{item.index}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Right Status + Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <span className="hidden lg:inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-[#7CA39C] tabular-nums">
            <span className="w-1.5 h-1.5 bg-[#7CA39C]" aria-hidden="true" />
            India · Open to SWE Roles
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#ECE7DD]/25 text-[#ECE7DD] hover:border-[#F05A36] hover:text-[#F05A36] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#ECE7DD]/20 bg-[#181613] px-5 py-4"
        >
          <ul className="divide-y divide-[#ECE7DD]/10">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 text-sm font-mono uppercase tracking-[0.06em] text-[#ECE7DD] hover:text-[#F05A36] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-[#F05A36] tabular-nums">{item.index}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
