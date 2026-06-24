import { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
  onDemoClick: () => void;
}

export function Navbar({ onContactClick, onDemoClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detection
      const sections = ['home', 'services', 'solutions', 'about', 'pricing', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Solutions', id: 'solutions' },
    { name: 'About', id: 'about' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#030014]/80 backdrop-blur-md border-b border-white/5 py-4 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 p-[1.5px] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            <div className="w-full h-full bg-[#030014] rounded-[10px] flex items-center justify-center">
              <Cpu className="text-cyan-400 w-5 h-5 transition-transform duration-300 group-hover:rotate-45" />
            </div>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400 tracking-tight font-sans">
            Tech<span className="text-cyan-400">Nova</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-sm font-medium transition-colors hover:text-white cursor-pointer py-1 relative ${
                activeSection === link.id ? 'text-white' : 'text-slate-400'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop Demo CTA */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={onContactClick}
            className="text-sm font-medium text-slate-300 hover:text-white cursor-pointer px-4 py-2 transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={onDemoClick}
            className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-white rounded-xl group bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 hover:text-white focus:ring-2 focus:outline-none focus:ring-cyan-800 transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] cursor-pointer"
          >
            <span className="relative px-5 py-2 transition-all ease-in duration-75 bg-[#030014] rounded-[10px] group-hover:bg-opacity-0">
              Book a Demo
            </span>
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-slate-300 hover:text-white p-2 rounded-lg hover:bg-slate-900 border border-transparent hover:border-slate-800 transition-all cursor-pointer focus:outline-none"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[77px] bg-[#030014]/95 backdrop-blur-lg border-b border-white/5 py-6 px-6 shadow-2xl flex flex-col gap-5 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-left text-base font-semibold py-2 transition-colors ${
                  activeSection === link.id ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          <hr className="border-slate-800" />

          <div className="flex items-center justify-between gap-4">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onContactClick();
              }}
              className="flex-1 text-center font-medium text-slate-400 py-2.5 rounded-xl border border-slate-800 hover:bg-slate-900 transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onDemoClick();
              }}
              className="flex-1 text-center font-medium bg-gradient-to-r from-cyan-400 to-blue-500 py-2.5 rounded-xl hover:opacity-90 transition-all text-slate-950 shadow-lg shadow-cyan-400/20"
            >
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
