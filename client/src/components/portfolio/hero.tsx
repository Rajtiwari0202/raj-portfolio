import { Github, Linkedin, Mail, Code, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="pt-24 pb-16 min-h-screen flex items-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-6" data-testid="hero-name">
              <span className="gradient-text">Raj Tiwari</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed" data-testid="hero-tagline">
              Relentless Learner | Deep Learning & Full-Stack Developer | DevOps-Driven Innovator
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button 
              onClick={() => scrollToSection("projects")} 
              className="inline-flex items-center px-8 py-3"
              data-testid="button-view-work"
            >
              <Code className="mr-2 h-4 w-4" />
              View My Work
            </Button>
            <Button 
              variant="outline"
              onClick={() => scrollToSection("contact")} 
              className="inline-flex items-center px-8 py-3"
              data-testid="button-contact"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              Get In Touch
            </Button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a 
              href="https://github.com/Rajtiwari0202" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-2xl"
              data-testid="link-github"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/raj-tiwari-687b67284" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors text-2xl"
              data-testid="link-linkedin"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="mailto:rajtiwari16916@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors text-2xl"
              data-testid="link-email"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
