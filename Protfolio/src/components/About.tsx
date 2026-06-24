import { GraduationCap, Calendar, MapPin, Award, User, Target } from "lucide-react";
import { EducationItem } from "../types";

export default function About() {
  const educationList: EducationItem[] = [
    {
      id: "btech",
      degree: "Bachelor of Technology (Computer Science and Engineering)",
      school: "Yashwantrao Chavan College of Engineering (YCCE)",
      duration: "2025 – Present",
      location: "Nagpur, Maharashtra, India",
    },
    {
      id: "diploma",
      degree: "Diploma in Information Technology",
      school: "Government Polytechnic Nagpur",
      duration: "2022 – 2025",
      location: "Nagpur, Maharashtra, India",
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-gradient-to-br from-[#120e2e] via-[#1e1b4b] to-[#040212] overflow-hidden">
      
      {/* Decorative gradient background blur */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-[#a855f7]/5 blur-[120px]" />
        <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#22d3ee]/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header - Bold Typography Standard style */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#22d3ee]/10 border border-[#22d3ee]/25 text-xs font-black text-[#22d3ee] font-mono uppercase tracking-wider mb-4">
            <User className="w-3.5 h-3.5" />
            <span>Profile Synopsis</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black uppercase text-white tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#a855f7]">Myself</span>
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-[#22d3ee] to-[#a855f7] mx-auto rounded-full mt-5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Biographic overview and mission (Left Col) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass p-8 sm:p-10 rounded-2xl glow-border">
              <h3 className="text-2xl sm:text-3xl font-sans font-black uppercase text-white tracking-tight mb-4">
                Creative Mind & <span className="text-[#22d3ee]">Aspiring Engineer</span>
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Hello! I'm Shrutika Burde, a Computer Science and Engineering student at Yashwantrao Chavan College of Engineering (YCCE), Nagpur. I am passionate about web development, software engineering, and creating innovative digital solutions.
              </p>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base mt-4">
                Through internships and academic projects, I have gained practical experience in modern web technologies, application development, and problem-solving. I enjoy learning new technologies and building impactful projects that improve user experiences.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10">
                <div className="flex items-start space-x-3.5">
                  <div className="bg-[#22d3ee]/10 p-2.5 rounded-xl text-[#22d3ee] mt-1 border border-[#22d3ee]/20">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-extrabold uppercase text-xs tracking-wider text-white">Main Focus</h5>
                    <p className="text-xs text-slate-400 mt-1">Full Stack Dev & Mobile Apps</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="bg-[#a855f7]/10 p-2.5 rounded-xl text-[#a855f7] mt-1 border border-[#a855f7]/20">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-extrabold uppercase text-xs tracking-wider text-white">Key Quality</h5>
                    <p className="text-xs text-slate-400 mt-1">Creative Problem Solving</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Timeline Details (Right Col) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass p-8 sm:p-10 rounded-2xl glow-border">
              <div className="flex items-center space-x-3.5 mb-8">
                <div className="bg-[#22d3ee]/10 p-2.5 rounded-xl text-[#22d3ee] border border-[#22d3ee]/20">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-sans font-black uppercase text-white tracking-tight">
                  Academic Timeline
                </h3>
              </div>

              <div className="space-y-8 relative before:absolute before:top-2 before:bottom-0 before:left-[17px] before:w-0.5 before:bg-white/10">
                {educationList.map((edu, idx) => (
                  <div key={edu.id} className="relative pl-10 group">
                    
                    {/* Timeline Node Icon/Marker */}
                    <div className={`absolute left-0 top-1 w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      idx === 0 
                        ? "bg-[#22d3ee] border-[#22d3ee] text-[#1e1b4b] shadow-lg shadow-[#22d3ee]/25 scale-110" 
                        : "bg-[#120e2e] border-white/20 text-slate-400 group-hover:border-[#22d3ee] group-hover:text-[#22d3ee]"
                    }`}>
                      <GraduationCap className="w-4 h-4" />
                    </div>

                    {/* Timeline Card */}
                    <div className="glass-light p-6 rounded-xl hover:bg-white/[0.04] border border-white/5 hover:border-white/10 transition-all duration-300">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-[10px] font-mono font-black uppercase px-2.5 py-1 bg-[#22d3ee]/14 text-[#22d3ee] border border-[#22d3ee]/20 rounded-full flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          <span>{edu.duration}</span>
                        </span>
                        <span className="text-[10px] font-mono font-bold uppercase text-slate-400 flex items-center">
                          <MapPin className="w-3.5 h-3.5 text-[#a855f7] mr-1" />
                          <span> Nagpur, MH</span>
                        </span>
                      </div>
                      
                      <h4 className="text-base sm:text-lg font-extrabold text-white group-hover:text-[#22d3ee] transition-colors duration-200 uppercase tracking-tight">
                        {edu.degree}
                      </h4>
                      
                      <p className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
                        {edu.school}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
