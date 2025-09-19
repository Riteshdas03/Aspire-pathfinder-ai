import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Target, 
  TrendingUp, 
  MessageCircle, 
  BookOpen, 
  Award,
  Users,
  BarChart3,
  Sparkles
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "AI Career Advisor",
      description: "Get personalized career recommendations based on your skills, interests, and market demand using advanced AI algorithms.",
      badge: "AI-Powered",
      gradient: "from-primary to-primary-glow"
    },
    {
      icon: Target,
      title: "Skill Roadmaps",
      description: "Receive customized learning paths with step-by-step guidance to achieve your career goals effectively.",
      badge: "Personalized",
      gradient: "from-secondary to-secondary-glow"
    },
    {
      icon: TrendingUp,
      title: "Market Insights",
      description: "Stay updated with real-time job market trends, salary data, and demand forecasts for different career paths.",
      badge: "Real-time",
      gradient: "from-accent to-green-500"
    },
    {
      icon: MessageCircle,
      title: "AI Chat Assistant",
      description: "Ask questions about careers, skills, and get instant AI-powered guidance available 24/7.",
      badge: "24/7 Support",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: BookOpen,
      title: "Learning Resources",
      description: "Access curated courses, tutorials, and resources tailored to your chosen career path.",
      badge: "Curated",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Award,
      title: "Progress Tracking",
      description: "Monitor your learning progress with achievements, badges, and milestone celebrations.",
      badge: "Gamified",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Users,
      title: "Mentor Network",
      description: "Connect with industry mentors and professionals for guidance and networking opportunities.",
      badge: "Community",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Get detailed insights into your learning patterns, strengths, and areas for improvement.",
      badge: "Insights",
      gradient: "from-teal-500 to-green-500"
    }
  ];

  return (
    <section id="features" className="py-20 bg-muted/20">
      <div className="container">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center rounded-full border bg-background px-3 py-1 text-xs font-medium animate-scale-in">
            <Sparkles className="mr-1 h-3 w-3 text-primary" />
            Powerful Features
          </div>
          <h2 className="text-3xl md:text-4xl font-bold animate-fade-in">
            Everything you need for{" "}
            <span className="text-gradient-primary">career success</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Our comprehensive platform provides AI-powered guidance, personalized learning paths, 
            and real-time insights to help you make informed career decisions.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={feature.title}
              className="group relative overflow-hidden border-0 bg-gradient-card hover:shadow-elegant transition-all duration-500 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              <CardHeader className="relative">
                <div className="flex items-start justify-between">
                  <div className={`rounded-lg p-2 bg-gradient-to-br ${feature.gradient} bg-opacity-10`}>
                    <feature.icon className={`h-6 w-6 bg-gradient-to-br ${feature.gradient} bg-clip-text`} style={{ 
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }} />
                  </div>
                  <Badge variant="secondary" className="text-xs font-medium">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="relative">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-hero mb-4 animate-glow">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Ready to discover your potential?</h3>
          <p className="text-muted-foreground mb-6">Join thousands of students who have found their perfect career path.</p>
        </div>
      </div>
    </section>
  );
};

export default Features;