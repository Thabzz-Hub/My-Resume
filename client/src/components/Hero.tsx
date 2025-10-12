import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import heroBackground from "@assets/stock_images/abstract_geometric_t_d4f47243.jpg";

export function Hero() {
  const [displayText, setDisplayText] = useState("");
  const roles = ["Software Developer", "Problem Solver", "App Builder"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < currentRole.length) {
            setDisplayText(currentRole.substring(0, charIndex + 1));
            setCharIndex(charIndex + 1);
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          if (charIndex > 0) {
            setDisplayText(currentRole.substring(0, charIndex - 1));
            setCharIndex(charIndex - 1);
          } else {
            setIsDeleting(false);
            setRoleIndex((roleIndex + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 text-center animate-fade-up">
        <div className="space-y-8">
          <h1 className="text-6xl lg:text-8xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent">
              Your Name
            </span>
          </h1>
          
          <div className="h-16 flex items-center justify-center">
            <p className="text-2xl lg:text-4xl font-semibold text-muted-foreground">
              {displayText}
              <span className="animate-glow">|</span>
            </p>
          </div>

          <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
            I design experiences, build real solutions, and I'm always evolving.
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Button
              size="lg"
              onClick={scrollToProjects}
              data-testid="button-view-work"
              className="group"
            >
              View My Work
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToContact}
              data-testid="button-lets-connect"
              className="backdrop-blur-sm bg-background/50"
            >
              <Mail className="mr-2 h-4 w-4" />
              Let's Connect
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
