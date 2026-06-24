import { useState, useEffect, MouseEvent } from "react";
import { Menu, X, Code2 } from "lucide-react";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass shadow-lg border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            id="logo"
            href="#hero"
            onClick={(e) => handleClick(e, "#hero")}
            className="flex items-center space-x-2 text-white font-sans font-black text-lg sm:text-xl tracking-tighter uppercase group"
          >
            <div className="bg-gradient-to-r from-brand-500 to-cyan-500 p-2 rounded-xl text-white shadow-md shadow-brand-500/20 group-hover:from-cyan-500 group-hover:to-brand-500 transition-colors duration-300">
              <Code2 className="w-5 h-5 text-[#1e1b4b]" />
            </div>
            <span>
              SHRUTIKA<span className="text-[#22d3ee] font-black">.</span>BURDE
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase()}`}
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={`text-xs uppercase tracking-widest font-extrabold transition-colors duration-300 relative py-1 ${
                    isActive
                      ? "text-[#22d3ee]"
                      : "text-slate-300 hover:text-[#22d3ee]"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#22d3ee] rounded-full animate-pulse" />
                  )}
                </a>
              );
            })}
            <a
              id="cta-resume"
              href="resume.pdf"
              download="Shrutika_Burde_Resume.pdf"
              className="text-xs bg-[#22d3ee] hover:bg-[#a855f7] tracking-wider uppercase font-black px-4 py-2 text-[#1e1b4b] hover:text-white rounded-lg transition-all duration-300 hover:scale-105 shadow-md shadow-[#22d3ee]/20"
            >
              DOWNLOAD RESUME
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden">
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none transition-colors duration-200"
            >
              {isOpen ? <X className="w-6 h-6 text-[#22d3ee]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <div
        id="mobile-drawer"
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2 glass border-t border-white/10 mt-4">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                id={`nav-mobile-${link.name.toLowerCase()}`}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`block px-4 py-2.5 rounded-lg text-sm uppercase tracking-wider font-extrabold transition-colors duration-200 ${
                  isActive
                    ? "bg-[#22d3ee]/14 text-[#22d3ee] border-l-4 border-[#22d3ee]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <a
            id="mobile-cta-resume"
            href="resume.pdf"
            download="Shrutika_Burde_Resume.pdf"
            className="block text-center w-full mt-4 text-xs tracking-wider uppercase font-black px-4 py-3 bg-[#22d3ee] text-[#1e1b4b] rounded-lg transition-colors duration-200"
          >
            DOWNLOAD RESUME
          </a>
        </div>
      </div>
    </nav>
  );
}
