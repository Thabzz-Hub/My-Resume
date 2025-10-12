import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, TrendingUp } from "lucide-react";

interface InProgressProject {
  id: string;
  title: string;
  description: string;
  progress: number;
  status: "planning" | "development" | "testing";
}

//todo: remove mock functionality - replace with real in-progress projects
const inProgressProjects: InProgressProject[] = [
  {
    id: "1",
    title: "Real-time Collaboration Tool",
    description: "WebRTC-based video conferencing with document collaboration",
    progress: 65,
    status: "development",
  },
  {
    id: "2",
    title: "AI Code Review Assistant",
    description: "ML-powered code analysis and suggestion engine",
    progress: 40,
    status: "development",
  },
  {
    id: "3",
    title: "Blockchain Voting System",
    description: "Secure, transparent voting platform using smart contracts",
    progress: 20,
    status: "planning",
  },
];

const statusColors = {
  planning: "bg-chart-4",
  development: "bg-chart-2",
  testing: "bg-chart-3",
};

export function InProgressProjects() {
  return (
    <section className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h2 className="text-4xl lg:text-5xl font-bold">In Progress</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Current projects I'm actively building
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {inProgressProjects.map((project) => (
            <Card key={project.id} className="p-6 hover-elevate transition-all duration-300" data-testid={`card-in-progress-${project.id}`}>
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-semibold" data-testid={`text-in-progress-title-${project.id}`}>{project.title}</h3>
                <Badge variant="outline" className="capitalize">
                  <span className={`h-2 w-2 rounded-full mr-2 ${statusColors[project.status]}`} />
                  {project.status}
                </Badge>
              </div>
              
              <p className="text-muted-foreground mb-4">{project.description}</p>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <Progress value={project.progress} data-testid={`progress-${project.id}`} />
              </div>

              <Button variant="outline" size="sm" className="w-full mt-4" data-testid={`button-follow-progress-${project.id}`}>
                <Clock className="h-4 w-4 mr-2" />
                Follow Progress
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
