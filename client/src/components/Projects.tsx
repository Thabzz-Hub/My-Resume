import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProjectCard, type Project } from "./ProjectCard";
import webApp1 from "@assets/stock_images/modern_web_applicati_4b1d56c2.jpg";
import webApp2 from "@assets/stock_images/modern_web_applicati_3ce2f55e.jpg";
import webApp3 from "@assets/stock_images/modern_web_applicati_afb541d4.jpg";
import mobileApp1 from "@assets/stock_images/mobile_app_design_mo_c1be53a3.jpg";
import mobileApp2 from "@assets/stock_images/mobile_app_design_mo_7beb2607.jpg";
import aiProject from "@assets/stock_images/coding_programming_d_3e3163bd.jpg";

//todo: remove mock functionality - replace with real project data
const mockProjects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory and payment processing.",
    image: webApp1,
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Apps",
  },
  {
    id: "2",
    title: "Task Management App",
    description: "Collaborative task manager with real-time updates and team features.",
    image: webApp2,
    tech: ["React", "TypeScript", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Apps",
  },
  {
    id: "3",
    title: "Analytics Dashboard",
    description: "Data visualization platform for business intelligence and reporting.",
    image: webApp3,
    tech: ["React", "Python", "PostgreSQL"],
    liveUrl: "#",
    category: "Web Apps",
  },
  {
    id: "4",
    title: "Fitness Tracker",
    description: "Mobile app for tracking workouts and nutrition with AI recommendations.",
    image: mobileApp1,
    tech: ["React", "Node.js"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Mobile",
  },
  {
    id: "5",
    title: "Social Network App",
    description: "Social platform with real-time messaging and content sharing.",
    image: mobileApp2,
    tech: ["React", "MongoDB"],
    githubUrl: "#",
    category: "Mobile",
  },
  {
    id: "6",
    title: "AI Content Generator",
    description: "Machine learning powered content creation and optimization tool.",
    image: aiProject,
    tech: ["Python", "TypeScript", "AWS"],
    liveUrl: "#",
    githubUrl: "#",
    category: "AI",
  },
];

type FilterType = "All" | "Web Apps" | "Mobile" | "AI" | "Scripts";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const filteredProjects = mockProjects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter
  );

  const filters: FilterType[] = ["All", "Web Apps", "Mobile", "AI", "Scripts"];

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-world applications built with modern technologies
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => setActiveFilter(filter)}
              data-testid={`button-filter-${filter.toLowerCase().replace(' ', '-')}`}
            >
              {filter}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
