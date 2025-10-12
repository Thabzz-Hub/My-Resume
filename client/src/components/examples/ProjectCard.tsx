import { ProjectCard } from "../ProjectCard";
import webApp1 from "@assets/stock_images/modern_web_applicati_4b1d56c2.jpg";

export default function ProjectCardExample() {
  const mockProject = {
    id: "1",
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory and payment processing.",
    image: webApp1,
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Web Apps" as const,
  };

  return (
    <div className="p-8 max-w-sm">
      <ProjectCard project={mockProject} />
    </div>
  );
}
