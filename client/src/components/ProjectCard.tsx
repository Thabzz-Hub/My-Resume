import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { TechBadge } from "./TechBadge";

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  category: "Web Apps" | "Mobile" | "AI" | "Scripts";
}

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 group" data-testid={`card-project-${project.id}`}>
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2" data-testid={`text-project-title-${project.id}`}>{project.title}</h3>
        <p className="text-muted-foreground mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech) => (
            <TechBadge key={tech} tech={tech} variant="outline" />
          ))}
        </div>

        <div className="flex gap-2">
          {project.liveUrl && (
            <Button 
              size="sm" 
              onClick={() => window.open(project.liveUrl, '_blank')}
              data-testid={`button-live-demo-${project.id}`}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Live Demo
            </Button>
          )}
          {project.githubUrl && (
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => window.open(project.githubUrl, '_blank')}
              data-testid={`button-github-${project.id}`}
            >
              <Github className="h-4 w-4 mr-2" />
              GitHub
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
