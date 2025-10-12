import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Lightbulb, Zap } from "lucide-react";
import { TechBadge } from "./TechBadge";

export function About() {
  const techStack = [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "Docker",
    "AWS",
    "PostgreSQL",
    "Tailwind",
  ];

  return (
    <section id="about" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Crafting digital experiences with passion and precision
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 hover-elevate transition-all duration-300" data-testid="card-about-bio">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Code2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Who I Am</h3>
            <p className="text-muted-foreground">
              Full-stack developer with a passion for creating intuitive, scalable applications that solve real problems.
            </p>
          </Card>

          <Card className="p-6 hover-elevate transition-all duration-300" data-testid="card-about-facts">
            <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
              <Lightbulb className="h-6 w-6 text-chart-2" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Fun Facts</h3>
            <ul className="text-muted-foreground space-y-1">
              <li>• Coffee enthusiast ☕</li>
              <li>• Open source contributor</li>
              <li>• Always learning something new</li>
            </ul>
          </Card>

          <Card className="p-6 hover-elevate transition-all duration-300" data-testid="card-about-current">
            <div className="h-12 w-12 rounded-lg bg-chart-3/10 flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-chart-3" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Currently Working On</h3>
            <div className="flex items-center gap-2">
              <Badge variant="default" className="animate-glow" data-testid="badge-status">
                <span className="h-2 w-2 rounded-full bg-chart-2 mr-2" />
                AI-powered SaaS
              </Badge>
            </div>
          </Card>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-semibold mb-6">Tech Stack</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {techStack.map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
