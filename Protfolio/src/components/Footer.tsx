import { Mail, Linkedin, Github, ChevronUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[#120e2e] border-t border-white/10 py-12 relative">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Copyright description */}
          <div className="text-center md:text-left space-y-2">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} <span className="text-white font-black uppercase tracking-tight">SHRUTIKA BURDE</span>. All Rights Reserved.
            </p>
            <p className="text-slate-500 text-[10px] font-mono uppercase tracking-widest">
              Designed as a modern portfolio for Computer Science Engineering.
            </p>
          </div>

          {/* Social links row - MUST include email icon */}
          <div className="flex items-center space-x-3">
            {/* Email Icon Link as explicitly requested */}
            <a
              id="footer-email-link"
              href="mailto:burdeshrutika4@gmail.com"
              className="p-3 bg-[#1e1b4b] border border-white/10 hover:border-[#22d3ee] rounded-xl text-slate-400 hover:text-[#22d3ee] transition-all duration-200"
              title="Mail Shrutika Burde"
            >
              <Mail className="w-5 h-5" />
            </a>

            {/* GitHub Profile */}
            <a
              id="footer-github-link"
              href="https://github.com/shrutika-burde"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#1e1b4b] border border-white/10 hover:border-[#22d3ee] rounded-xl text-slate-400 hover:text-[#22d3ee] transition-all duration-200"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>

            {/* LinkedIn Mock */}
            <a
              id="footer-linkedin-link"
              href="https://linkedin.com/in/shrutika-burde"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#1e1b4b] border border-white/10 hover:border-[#22d3ee] rounded-xl text-slate-400 hover:text-[#22d3ee] transition-all duration-200"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Return To Top Button */}
          <button
            onClick={handleScrollToTop}
            className="p-3 bg-[#1e1b4b] border border-white/10 hover:border-[#22d3ee] rounded-xl text-slate-400 hover:text-[#22d3ee] transition-all duration-200"
            title="Scroll to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </button>

        </div>
      </div>
    </footer>
  );
}
