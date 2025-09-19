import { Brain, Mail, Phone, MapPin, Github, Twitter, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Brain className="h-8 w-8 text-primary animate-pulse-slow" />
                <div className="absolute inset-0 animate-glow rounded-full opacity-50" />
              </div>
              <span className="text-xl font-bold text-gradient-primary">
                Aspire AI
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Empowering Indian students with AI-powered career guidance, 
              personalized learning paths, and real-time market insights.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                <Github className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Platform Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Platform</h4>
            <nav className="flex flex-col space-y-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                AI Career Advisor
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                Skill Roadmaps
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                Market Insights
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                Learning Resources
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                Progress Tracking
              </a>
            </nav>
          </div>

          {/* Support Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Support</h4>
            <nav className="flex flex-col space-y-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                Help Center
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                Community Forum
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                Contact Support
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                FAQs
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-smooth text-sm">
                Tutorials
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Get in Touch</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Mail className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">hello@aspireai.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">
                    Bangalore, Karnataka<br />
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="max-w-md mx-auto text-center space-y-4">
            <h4 className="font-semibold">Stay Updated</h4>
            <p className="text-sm text-muted-foreground">
              Get the latest career insights and platform updates delivered to your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button size="sm" className="bg-gradient-hero hover-glow-primary">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-smooth">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-smooth">Cookie Policy</a>
            <a href="#" className="hover:text-primary transition-smooth">Accessibility</a>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Aspire AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;