import { Github, ExternalLink, Sprout, Coins, Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Projects() {
  const projects = [
    {
      title: "AgriConnect – SIH 2025",
      description: "Comprehensive agricultural platform connecting farmers with modern technology and market solutions.",
      status: "Ongoing",
      statusColor: "bg-primary/10 text-primary",
      icon: Sprout,
      technologies: ["React", "Django"],
      githubUrl: "https://github.com/Rajtiwari0202/AgriConnect-Platform",
    },
    {
      title: "CredTech Hackathon – IITK",
      description: "Financial technology solution developed during IIT Kanpur's CredTech hackathon competition.",
      status: "Completed",
      statusColor: "bg-accent/50 text-accent-foreground",
      icon: Coins,
      technologies: ["FinTech", "Blockchain"],
      githubUrl: "https://github.com/Rajtiwari0202/credtech-hackathon",
    },
    {
      title: "MNIST-From-Scratch",
      description: "Built a neural network using NumPy without TensorFlow/PyTorch to understand deep learning fundamentals.",
      status: "Completed",
      statusColor: "bg-accent/50 text-accent-foreground",
      icon: Brain,
      technologies: ["NumPy", "ML"],
      githubUrl: "https://github.com/Rajtiwari0202/mnist-from-scratch-numpy",
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="projects-title">Featured Projects</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="projects-subtitle">
              A collection of projects showcasing my expertise in full-stack development, machine learning, and system design.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div 
                  key={project.title}
                  className="bg-card border border-border rounded-xl p-6 card-hover"
                  data-testid={`project-${index}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-primary">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <Badge className={`text-xs px-2 py-1 font-medium ${project.statusColor}`} data-testid={`project-status-${index}`}>
                      {project.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-semibold mb-3" data-testid={`project-title-${index}`}>{project.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed" data-testid={`project-description-${index}`}>
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={tech} 
                          variant="secondary" 
                          className="text-xs"
                          data-testid={`project-tech-${index}-${techIndex}`}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-colors"
                      data-testid={`project-github-${index}`}
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" asChild data-testid="button-all-projects">
              <a href="https://github.com/Rajtiwari0202" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                View All Projects on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
