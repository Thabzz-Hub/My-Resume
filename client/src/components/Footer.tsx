import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-muted-foreground">
              © {currentYear} Your Name. Made with{" "}
              <Heart className="inline h-4 w-4 text-primary fill-primary" /> and lots of coffee
            </p>
          </div>

          <div className="flex gap-2">
            <Button variant="ghost" size="icon" data-testid="button-footer-github">
              <Github className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-footer-linkedin">
              <Linkedin className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-footer-email">
              <Mail className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
