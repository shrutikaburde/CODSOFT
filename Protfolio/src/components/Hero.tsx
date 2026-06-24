import { MouseEvent } from "react";
import { motion } from "motion/react";
import { MapPin, Mail, ArrowRight, Download, Terminal, ChevronDown } from "lucide-react";

export default function Hero() {
  const handleScrollToAbout = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      const offset = 80;
      const elementPosition = aboutSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-gradient-to-br from-[#120e2e] via-[#1e1b4b] to-[#040212]"
    >
      {/* Background Watermark Header - Bold Typography theme characteristic */}
      <div className="absolute top-1/4 right-[2%] text-[100px] sm:text-[140px] lg:text-[180px] font-black pointer-events-none select-none text-white/[0.02] tracking-tighter uppercase font-sans">
        DEVELOPER
      </div>

      {/* Animated Glow Rings / Mesh in absolute coordinates */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-[45vw] h-[45vw] rounded-full bg-[#a855f7]/10 blur-[140px]" />
        <div className="absolute bottom-10 right-10 w-[45vw] h-[45vw] rounded-full bg-[#22d3ee]/10 blur-[140px]" />
        {/* Fine grid network pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Copy - Column (Left / 7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            {/* Real Status Batch */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#22d3ee]/10 border border-[#22d3ee]/30 text-xs font-black text-[#22d3ee] font-mono tracking-wider uppercase"
            >
              <Terminal className="w-4 h-4 text-[#22d3ee]" />
              <span>Seeking Software Engineering Opportunities</span>
            </motion.div>

            {/* Display Headings */}
            <div className="space-y-3">
              <motion.h4
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-base sm:text-lg font-mono font-semibold tracking-widest text-[#22d3ee] uppercase"
              >
                NAMASTE, I AM
              </motion.h4>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-5xl sm:text-7xl lg:text-8xl font-sans font-black tracking-tight text-white leading-none uppercase animate-pulse"
              >
                Shrutika <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#a855f7]">Burde</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg sm:text-xl font-semibold text-slate-300 max-w-xl leading-relaxed mt-4"
              >
                Computer Science Engineering Student <span className="text-[#22d3ee] font-black">|</span> Web Developer <span className="text-[#a855f7] font-black">|</span> Aspiring Software Engineer
              </motion.p>
            </div>

            {/* Sub Meta Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-mono"
            >
              <div className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-xl border border-white/10 text-slate-200">
                <MapPin className="w-4 h-4 text-[#22d3ee]" />
                <span className="font-bold tracking-widest uppercase text-[10px]">Nagpur, MH, India</span>
              </div>
              <a
                href="mailto:burdeshrutika4@gmail.com"
                className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-xl border border-white/10 hover:border-[#22d3ee] text-slate-200 hover:text-[#22d3ee] transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-[#a855f7]" />
                <span className="font-bold tracking-widest uppercase text-[10px]">burdeshrutika4@gmail.com</span>
              </a>
            </motion.div>

            {/* Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4"
            >
              <button
                id="hero-btn-portfolio"
                onClick={handleScrollToAbout}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#a855f7] to-[#7c3aed] hover:from-[#7c3aed] hover:to-[#a855f7] text-white font-extrabold uppercase tracking-wider text-xs rounded-xl shadow-lg shadow-[#a855f7]/25 flex items-center justify-center space-x-2 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                id="hero-btn-resume"
                href="resume.pdf"
                download="Shrutika_Burde_Resume.pdf"
                className="w-full sm:w-auto px-8 py-4 bg-[#22d3ee] hover:bg-[#120e2e] border border-[#22d3ee] text-[#1e1b4b] hover:text-[#22d3ee] font-extrabold uppercase tracking-wider text-xs rounded-xl flex items-center justify-center space-x-2 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 shadow-md shadow-[#22d3ee]/10"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </motion.div>

          </div>

          {/* Portrait Illustration - Column (Right / 5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              
              {/* Outer Neon Glow Rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#22d3ee] opacity-30 blur-2xl animate-pulse duration-[6000ms]" />
              <div className="absolute -inset-3 rounded-full border-2 border-dashed border-[#22d3ee]/30 animate-[spin_40s_linear_infinite]" />
              <div className="absolute -inset-6 rounded-full border border-white/5 animate-[spin_8s_linear_infinite_reverse]" />

              {/* Avatar Container */}
              <div className="absolute inset-2 bg-[#120e2e] rounded-full p-2.5 border-4 border-white/10 shadow-2xl overflow-hidden flex items-center justify-center">
                <img
                  src="/src/assets/images/profile_avatar_1782026554029.jpg"
                  alt="Shrutika Burde Profile Avatar"
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Float badge 1: Tech tag */}
              <div className="absolute -top-1 -right-2 bg-[#120e2e] border-2 border-[#22d3ee]/30 px-3 py-1.5 rounded-xl shadow-lg flex items-center space-x-1.5 font-mono text-xs text-[#22d3ee] font-black uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22d3ee] animate-ping" />
                <span>React.js</span>
              </div>

              {/* Float badge 2: Flutter */}
              <div className="absolute bottom-5 -left-5 bg-[#120e2e] border-2 border-[#a855f7]/30 px-3 py-1.5 rounded-xl shadow-lg flex items-center space-x-1.5 font-mono text-xs text-[#a855f7] font-black uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#a855f7]" />
                <span>Flutter & Java</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Down arrow marker */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 flex flex-col items-center">
        <span className="text-[10px] font-mono tracking-widest text-[#22d3ee]/70 uppercase mb-2 animate-pulse font-black">Scroll Down</span>
        <button
          id="scroll-down-btn"
          onClick={() => {
            const aboutSection = document.querySelector("#about");
            if (aboutSection) {
              window.scrollTo({ top: aboutSection.getBoundingClientRect().top + window.pageYOffset - 80, behavior: "smooth" });
            }
          }}
          className="p-1 rounded-full border border-white/10 hover:border-[#22d3ee] text-slate-400 hover:text-[#22d3ee] transition-all duration-200 animate-bounce"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
