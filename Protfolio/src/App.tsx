/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = ["hero", "about", "skills", "experience", "projects", "contact"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for accuracy
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="app-root" className="min-h-screen bg-[#120e2e] text-slate-100 flex flex-col font-sans antialiased selection:bg-[#22d3ee]/20 selection:text-[#22d3ee]">
      
      {/* Dynamic Header & Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Single-view Content Layout */}
      <main className="flex-grow">
        
        {/* Hero Landing */}
        <Hero />

        {/* Biography & Education Timeline */}
        <About />

        {/* Tech Stack Catalog */}
        <Skills />

        {/* Work Logs & Internships */}
        <Experience />

        {/* Productive Showcase */}
        <Projects />

        {/* Interactive Delivery Form */}
        <Contact />

      </main>

      {/* Structured Footer */}
      <Footer />

    </div>
  );
}

