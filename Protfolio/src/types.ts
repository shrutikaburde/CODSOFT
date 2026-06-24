export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  duration: string;
  location: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
}

export interface ProjectItem {
  title: string;
  technologies: string[];
  description: string;
  category: "Web" | "Mobile";
  previewLink?: string;
  githubLink?: string;
}
