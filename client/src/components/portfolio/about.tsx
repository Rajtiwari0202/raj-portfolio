import { Code, Database, Server, Brain, Trophy, Award, Star, Tag } from "lucide-react";

export function About() {
  const skills = [
    { name: "C++", icon: Code },
    { name: "Python", icon: Code },
    { name: "JavaScript", icon: Code },
    { name: "React", icon: Code },
    { name: "Django", icon: Server },
    { name: "Databases", icon: Database },
    { name: "Docker", icon: Server },
    { name: "DevOps", icon: Server },
    { name: "Machine Learning", icon: Brain },
    { name: "LeetCode", icon: Trophy },
    { name: "Oracle Gen AI", icon: Tag },
  ];

  const certifications = [
    {
      title: "Finalist, HACKIITK 2025",
      description: "IIT Kanpur Hackathon",
      icon: Award,
    },
    {
      title: "HackerRank 4 Stars",
      description: "Problem Solving (Python) + C",
      icon: Star,
    },
    {
      title: "Oracle Foundations Associate",
      description: "Generative AI",
      icon: Tag,
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-title">About Me</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="about-description">
              Hard-working and consistent—I don't rest until my work is done. Passionate about deep learning, full-stack development, and scalable systems. Aiming to secure a top internship and placement at a major MNC or pursue remote engineering roles.
            </p>
          </div>
          
          {/* Skills Section */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-8 text-center" data-testid="skills-title">Technical Skills</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {skills.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <div 
                    key={skill.name}
                    className="bg-card border border-border rounded-lg p-4 text-center hover:border-primary/50 transition-colors card-hover"
                    data-testid={`skill-${index}`}
                  >
                    <div className="text-primary mb-2">
                      <IconComponent className="h-6 w-6 mx-auto" />
                    </div>
                    <span className="text-sm font-medium" data-testid={`skill-name-${index}`}>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-center" data-testid="certifications-title">Certifications & Honors</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => {
                const IconComponent = cert.icon;
                return (
                  <div 
                    key={cert.title}
                    className="bg-card border border-border rounded-lg p-6 text-center card-hover"
                    data-testid={`certification-${index}`}
                  >
                    <div className="text-primary mb-4">
                      <IconComponent className="h-8 w-8 mx-auto" />
                    </div>
                    <h4 className="font-semibold mb-2" data-testid={`cert-title-${index}`}>{cert.title}</h4>
                    <p className="text-sm text-muted-foreground" data-testid={`cert-description-${index}`}>{cert.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
