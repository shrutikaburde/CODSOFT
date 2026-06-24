import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { ExperienceItem } from "../types";

export default function Experience() {
  const experiences: ExperienceItem[] = [
    {
      role: "Web Development Intern",
      company: "Unified Mentor Pvt. Ltd.",
      duration: "January 2025 – May 2025",
      responsibilities: [
        "Developed and optimized production-ready responsive web applications.",
        "Worked extensively with frontend and backend technologies including HTML5, CSS3, JavaScript, React.js, and Firebase.",
        "Built substantial real-world projects, enhancing user retention and screen efficiency.",
        "Improved complex debugging, code modularity, and problem-solving lifecycles.",
        "Created rich, fluid, and highly interactive user interfaces matching modern responsive standards.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 relative bg-gradient-to-br from-[#120e2e] via-[#040212] to-[#120e2e] overflow-hidden">
      
      {/* Decorative gradient blur */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-[#22d3ee]/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#22d3ee]/10 border border-[#22d3ee]/25 text-xs font-black text-[#22d3ee] font-mono uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Employment Log</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-white tracking-tight">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#a855f7]">Experience</span>
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-[#22d3ee] to-[#a855f7] mx-auto rounded-full mt-5" />
        </div>

        {/* Experience Cards Grid/Layout */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Outer decorative glowing background */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#22d3ee] to-[#a855f7] rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-300" />
              
              <div className="glass p-8 sm:p-10 rounded-2xl border border-white/10 relative z-10 bg-[#120e2e]/90 duration-300 hover:scale-[1.01] hover:border-white/20">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-white/10">
                  <div className="space-y-2">
                    <div className="inline-flex items-center space-x-2 text-[#22d3ee] bg-[#22d3ee]/10 px-3 py-1 rounded-lg border border-[#22d3ee]/25 text-xs font-black font-mono uppercase tracking-wider">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Internship Position</span>
                    </div>
                    
                    <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                      {exp.role}
                    </h3>
                    
                    <div className="text-lg font-black text-[#22d3ee] flex items-center space-x-2 tracking-tight uppercase">
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row lg:items-center gap-2 sm:gap-4 font-mono text-xs">
                    <div className="flex items-center space-x-1.5 text-slate-300 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl">
                      <Calendar className="w-4 h-4 text-[#22d3ee]" />
                      <span className="font-extrabold uppercase tracking-wide">{exp.duration.toUpperCase()}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-slate-300 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl">
                      <MapPin className="w-4 h-4 text-[#a855f7]" />
                      <span className="font-extrabold uppercase tracking-wide">Nagpur (Remote)</span>
                    </div>
                  </div>
                </div>

                {/* Job Responsibilities */}
                <div className="pt-8">
                  <h4 className="text-xs font-black tracking-widest font-mono text-slate-400 uppercase mb-5">
                    Key responsibilities and outcomes
                  </h4>
                  <ul className="space-y-4">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start space-x-3 text-slate-300">
                        <span className="flex-shrink-0 bg-[#22d3ee]/10 p-1.5 rounded-full text-[#22d3ee] mt-0.5 border border-[#22d3ee]/20">
                          <CheckCircle2 className="w-4 h-4" />
                        </span>
                        <span className="text-sm sm:text-base leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Internal credentials badge */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black font-mono tracking-wider uppercase text-slate-500 mr-2">Stack Applied:</span>
                  {["React.js", "Firebase", "JavaScript", "HTML5", "CSS3", "Git"].map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-black px-3 py-1.5 bg-[#22d3ee]/10 rounded-xl text-[#22d3ee] border border-[#22d3ee]/20 font-mono tracking-wide"
                    >
                      {tech.toUpperCase()}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
