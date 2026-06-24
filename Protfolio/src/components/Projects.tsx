import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Folder, ExternalLink, Github, PieChart, CalendarDays, Utensils, Smartphone } from "lucide-react";
import { ProjectItem } from "../types";

export default function Projects() {
  const [filter, setFilter] = useState<"All" | "Web" | "Mobile">("All");

  const projectsList: ProjectItem[] = [
    {
      title: "AI Smart Budget – Personal Finance Planner",
      technologies: ["HTML", "CSS", "JavaScript", "Python", "Chart.js"],
      description: "Developed a personal finance tracking web application featuring expense management, savings optimization, GitHub Authentication, Chart.js visualizations, and machine learning-based expense prediction.",
      category: "Web",
      previewLink: "https://github.com/shrutika-burde",
      githubLink: "https://github.com/shrutika-burde",
    },
    {
      title: "Student-Teacher Appointment Management Sytem",
      technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Firebase"],
      description: "Built a web application allowing students to schedule appointments with teachers, manage bookings, and securely store appointment data using Firebase database systems.",
      category: "Web",
      previewLink: "https://github.com/shrutika-burde",
      githubLink: "https://github.com/shrutika-burde",
    },
    {
      title: "Recipe Book Hub",
      technologies: ["HTML", "CSS", "JavaScript"],
      description: "Created a recipe management platform with active search indexes, filtering, food category sorting, and client-side favorite recipe local storage functionality.",
      category: "Web",
      previewLink: "https://github.com/shrutika-burde",
      githubLink: "https://github.com/shrutika-burde",
    },
    {
      title: "Ruhani Mobile Application",
      technologies: ["Flutter", "Dart", "Firebase"],
      description: "Developed a volunteer management mobile application for Brahma Kumaris events, enabling secure registration, multi-event browsing, and student participation tracking.",
      category: "Mobile",
      previewLink: "https://github.com/shrutika-burde",
      githubLink: "https://github.com/shrutika-burde",
    },
  ];

  const filteredProjects = filter === "All"
    ? projectsList
    : projectsList.filter(proj => proj.category === filter);

  // Return icons based on projects
  const getProjectIcon = (title: string) => {
    if (title.includes("Budget")) return <PieChart className="w-8 h-8 text-[#22d3ee]" />;
    if (title.includes("Appointment")) return <CalendarDays className="w-8 h-8 text-[#a855f7]" />;
    if (title.includes("Recipe")) return <Utensils className="w-8 h-8 text-[#22d3ee]" />;
    return <Smartphone className="w-8 h-8 text-[#a855f7]" />;
  };

  return (
    <section id="projects" className="py-24 relative bg-gradient-to-br from-[#120e2e] via-[#040212] to-[#120e2e] overflow-hidden">
      
      {/* Decorative vector assets */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-12 w-[35vw] h-[35vw] rounded-full bg-[#a855f7]/5 blur-[140px]" />
        <div className="absolute bottom-1/3 left-12 w-[35vw] h-[35vw] rounded-full bg-[#22d3ee]/5 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#22d3ee]/10 border border-[#22d3ee]/25 text-xs font-black text-[#22d3ee] font-mono uppercase tracking-wider mb-4">
            <Folder className="w-3.5 h-3.5" />
            <span>Productive Works</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase text-white tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22d3ee] to-[#a855f7]">Projects</span>
          </h2>
          <div className="h-1.5 w-20 bg-gradient-to-r from-[#22d3ee] to-[#a855f7] mx-auto rounded-full mt-5" />
        </div>

        {/* Project Filters */}
        <div className="flex justify-center items-center space-x-3 mb-16">
          {(["All", "Web", "Mobile"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-3 rounded-xl text-xs tracking-widest uppercase font-mono font-black transition-all duration-300 ${
                filter === cat
                  ? "bg-[#22d3ee] text-[#1e1b4b] shadow-lg border border-[#22d3ee]"
                  : "bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/20"
              }`}
            >
              {cat === "All" ? "ALL PROJECTS" : `${cat.toUpperCase()} DEV`}
            </button>
          ))}
        </div>

        {/* Projects Grid with AnimatePresence */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={proj.title}
                className="group flex flex-col justify-between glass hover:bg-white/[0.03] p-6 sm:p-8 rounded-2xl relative overflow-hidden transition-all duration-300 border border-white/10 hover:border-[#22d3ee]/50 glow-border"
              >
                
                {/* Visual Accent Corner Graphic */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#22d3ee]/5 to-transparent rounded-tr-2xl group-hover:scale-110 transition-transform duration-500 pointer-events-none" />

                <div>
                  {/* Card top banner */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3.5 bg-[#120e2e] rounded-xl border border-white/10 group-hover:border-[#22d3ee]/40 transition-colors duration-300">
                      {getProjectIcon(proj.title)}
                    </div>
                    
                    <span className="text-[10px] font-black tracking-wider font-mono uppercase px-3 py-1 bg-[#22d3ee]/14 text-[#22d3ee] border border-[#22d3ee]/20 rounded-xl">
                      {proj.category.toUpperCase()}
                    </span>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-xl sm:text-2xl font-black uppercase text-white group-hover:text-[#22d3ee] tracking-tight transition-colors duration-200 leading-tight">
                    {proj.title}
                  </h3>
                  
                  <p className="text-slate-300 text-sm leading-relaxed mt-4">
                    {proj.description}
                  </p>
                </div>

                {/* Tech Badges & GitHub Links */}
                <div className="mt-8">
                  {/* Tech Stack Horizontal Lineup */}
                  <div className="flex flex-wrap gap-2.5 mb-6">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono font-black tracking-wider uppercase px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-xl"
                      >
                        {tech.toUpperCase()}
                      </span>
                    ))}
                  </div>

                  {/* Action Link Row */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <a
                      href={proj.githubLink || "https://github.com/shrutika-burde"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs font-black font-mono tracking-widest uppercase text-slate-400 hover:text-white transition-colors duration-200"
                    >
                      <Github className="w-4 h-4 text-[#a855f7]" />
                      <span>REPOSITORY</span>
                    </a>

                    <a
                      href={proj.previewLink || "https://github.com/shrutika-burde"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs font-black font-mono tracking-widest uppercase text-[#22d3ee] hover:text-white transition-colors duration-200"
                    >
                      <span>ACTIVE DEMO</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
