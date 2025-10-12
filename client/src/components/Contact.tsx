import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can collaborate
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="p-8" data-testid="card-contact-form">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  required
                  data-testid="input-name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  required
                  data-testid="input-email"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  data-testid="input-message"
                />
              </div>

              <Button type="submit" size="lg" className="w-full" data-testid="button-send-message">
                Send Message
              </Button>
            </form>
          </Card>

          <div className="space-y-8">
            <Card className="p-8" data-testid="card-contact-info">
              <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
              
              <div className="space-y-4">
                <Button variant="outline" size="lg" className="w-full justify-start" data-testid="button-linkedin">
                  <Linkedin className="h-5 w-5 mr-3" />
                  LinkedIn
                </Button>
                
                <Button variant="outline" size="lg" className="w-full justify-start" data-testid="button-github">
                  <Github className="h-5 w-5 mr-3" />
                  GitHub
                </Button>
                
                <Button variant="outline" size="lg" className="w-full justify-start" data-testid="button-email">
                  <Mail className="h-5 w-5 mr-3" />
                  your.email@example.com
                </Button>
              </div>
            </Card>

            <Button variant="default" size="lg" className="w-full" data-testid="button-download-cv">
              <Download className="h-5 w-5 mr-2" />
              Download CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
