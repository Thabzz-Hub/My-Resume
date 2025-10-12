import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { InProgressProjects } from "@/components/InProgressProjects";
import { Blog } from "@/components/Blog";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen" id="hero">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <InProgressProjects />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}
