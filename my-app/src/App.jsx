import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import AboutMe from './components/sections/AboutMe';
import Skills from './components/sections/Skills';
import GitHubStats from './components/sections/GitHubStats';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#11100E] text-[#ECE7DD] font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#F05A36] focus:text-[#11100E] focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Projects />
        <AboutMe />
        <Skills />
        <GitHubStats />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
