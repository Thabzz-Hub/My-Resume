import { Badge } from "@/components/ui/badge";
import { 
  SiReact, 
  SiTypescript, 
  SiNodedotjs, 
  SiPython, 
  SiDocker, 
  SiAmazon,
  SiPostgresql,
  SiMongodb,
  SiTailwindcss,
  SiNextdotjs
} from "react-icons/si";

const techIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  React: SiReact,
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  Python: SiPython,
  Docker: SiDocker,
  AWS: SiAmazon,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Tailwind: SiTailwindcss,
  "Next.js": SiNextdotjs,
};

interface TechBadgeProps {
  tech: string;
  variant?: "default" | "secondary" | "outline";
}

export function TechBadge({ tech, variant = "secondary" }: TechBadgeProps) {
  const Icon = techIcons[tech];

  return (
    <Badge variant={variant} className="gap-1.5" data-testid={`badge-tech-${tech.toLowerCase()}`}>
      {Icon && <Icon className="h-3 w-3" />}
      {tech}
    </Badge>
  );
}
