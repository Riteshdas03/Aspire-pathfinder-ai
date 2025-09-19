import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Target, TrendingUp, Play } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import heroImage from "@/assets/hero-career-guidance.jpg";
import DemoModal from "@/components/DemoModal";

const Hero = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleGetStarted = () => {
    if (user) {
      // Navigate to dashboard or main app
      navigate('/dashboard');
    } else {
      navigate('/auth?mode=signup');
    }
  };

  const handleWatchDemo = () => {
    setDemoModalOpen(true);
  };
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-muted/30" />
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary rounded-full blur-3xl animate-bounce-gentle" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-secondary rounded-full blur-3xl animate-bounce-gentle" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-accent rounded-full blur-2xl animate-bounce-gentle" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="container relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground animate-scale-in">
                <Sparkles className="mr-1 h-3 w-3 text-primary" />
                AI-Powered Career Guidance
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Your Personalized{" "}
                <span className="text-gradient-primary">Career & Skills</span>{" "}
                Advisor
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Discover your ideal career path with AI-powered recommendations, 
                personalized skill roadmaps, and real-time market insights tailored 
                for Indian students.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center gap-2 bg-muted/30 rounded-full px-4 py-2">
                <Target className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Personalized Recommendations</span>
              </div>
              <div className="flex items-center gap-2 bg-muted/30 rounded-full px-4 py-2">
                <TrendingUp className="h-4 w-4 text-secondary" />
                <span className="text-sm font-medium">Market Insights</span>
              </div>
              <div className="flex items-center gap-2 bg-muted/30 rounded-full px-4 py-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">AI-Powered Guidance</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Button 
                size="lg" 
                className="bg-gradient-hero hover-glow-primary text-lg font-semibold px-8 py-4 h-auto"
                onClick={handleGetStarted}
                disabled={loading}
                aria-label={user ? "Go to dashboard" : "Start your career journey"}
              >
                {user ? 'Go to Dashboard' : 'Start Your Journey'}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 hover:bg-muted/50 text-lg font-semibold px-8 py-4 h-auto transition-smooth"
                onClick={handleWatchDemo}
                aria-label="Watch demo video"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border/50 animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Students Guided</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">500+</div>
                <div className="text-sm text-muted-foreground">Career Paths</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">95%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div className="relative rounded-2xl overflow-hidden shadow-elegant hover-glow-primary">
              <img
                src={heroImage}
                alt="Students receiving AI-powered career guidance"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20" />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 bg-card/90 backdrop-blur-sm rounded-lg p-4 shadow-primary animate-bounce-gentle">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 bg-accent rounded-full animate-pulse-slow" />
                <span className="text-sm font-medium">AI Analyzing...</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-card/90 backdrop-blur-sm rounded-lg p-4 shadow-secondary animate-bounce-gentle" style={{ animationDelay: '1s' }}>
              <div className="text-sm font-medium text-secondary">Career Match: 98%</div>
              <div className="text-xs text-muted-foreground">Software Engineer</div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Modal */}
      <DemoModal 
        open={demoModalOpen} 
        onOpenChange={setDemoModalOpen} 
      />
    </section>
  );
};

export default Hero;