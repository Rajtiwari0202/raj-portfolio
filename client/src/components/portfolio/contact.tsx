import { Mail, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const contactMethods = [
    {
      title: "Email",
      icon: Mail,
      value: "rajtiwari16916@gmail.com",
      href: "mailto:rajtiwari16916@gmail.com",
      display: "rajtiwari16916@gmail.com",
    },
    {
      title: "GitHub",
      icon: Github,
      value: "github.com/Rajtiwari0202",
      href: "https://github.com/Rajtiwari0202",
      display: "github.com/Rajtiwari0202",
    },
    {
      title: "LinkedIn",
      icon: Linkedin,
      value: "linkedin.com/in/raj-tiwari",
      href: "https://www.linkedin.com/in/raj-tiwari-687b67284",
      display: "linkedin.com/in/raj-tiwari",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="contact-title">Get In Touch</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto" data-testid="contact-subtitle">
            I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {contactMethods.map((method, index) => {
              const IconComponent = method.icon;
              return (
                <div 
                  key={method.title}
                  className="bg-card border border-border rounded-xl p-6 text-center card-hover"
                  data-testid={`contact-method-${index}`}
                >
                  <div className="text-primary mb-4">
                    <IconComponent className="h-8 w-8 mx-auto" />
                  </div>
                  <h3 className="font-semibold mb-2" data-testid={`contact-title-${index}`}>{method.title}</h3>
                  <a 
                    href={method.href} 
                    target={method.href.startsWith("mailto:") ? "_self" : "_blank"}
                    rel={method.href.startsWith("mailto:") ? "" : "noopener noreferrer"}
                    className="text-muted-foreground hover:text-primary transition-colors break-all"
                    data-testid={`contact-link-${index}`}
                  >
                    {method.display}
                  </a>
                </div>
              );
            })}
          </div>
          
          <div className="bg-card border border-border rounded-xl p-8">
            <h3 className="text-xl font-semibold mb-6" data-testid="contact-cta-title">Let's Connect</h3>
            <p className="text-muted-foreground mb-6" data-testid="contact-cta-description">
              Whether you're looking for a dedicated developer for your team, want to collaborate on a project, or just want to connect, I'd love to hear from you!
            </p>
            <Button asChild data-testid="button-send-message">
              <a href="mailto:rajtiwari16916@gmail.com">
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
