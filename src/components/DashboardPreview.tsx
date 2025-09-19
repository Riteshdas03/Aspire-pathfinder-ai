import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { 
  MessageSquare, 
  TrendingUp, 
  Target, 
  BookOpen,
  Award,
  Calendar,
  User,
  Settings,
  Bell,
  Search
} from "lucide-react";

const DashboardPreview = () => {
  const { user } = useAuth();
  
  // Get user name from metadata or email
  const userName = user?.user_metadata?.name || user?.email?.split('@')[0] || 'Student';

  return (
    <section className="py-20">
      <div className="container">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold animate-fade-in">
            Your personalized{" "}
            <span className="text-gradient-primary">learning dashboard</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Track your progress, get AI recommendations, and manage your career journey 
            all in one beautiful, intuitive interface.
          </p>
        </div>

        {/* Dashboard Mockup */}
        <div className="relative mx-auto max-w-6xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
          {/* Dashboard Header */}
          <div className="bg-card border rounded-t-2xl p-6 shadow-elegant">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="h-10 w-10 rounded-full bg-gradient-hero flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">Welcome back, {userName}!</h3>
                  <p className="text-sm text-muted-foreground">Computer Science Student</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Bell className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Search className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-card border-0">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Target className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Career Match</p>
                      <p className="text-2xl font-bold text-primary">94%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-card border-0">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5 text-secondary" />
                    <div>
                      <p className="text-sm font-medium">Skills Progress</p>
                      <p className="text-2xl font-bold text-secondary">68%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-card border-0">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Award className="h-5 w-5 text-accent" />
                    <div>
                      <p className="text-sm font-medium">Achievements</p>
                      <p className="text-2xl font-bold text-accent">12</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-card border-0">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-purple-500" />
                    <div>
                      <p className="text-sm font-medium">Streak</p>
                      <p className="text-2xl font-bold text-purple-500">15d</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="bg-muted/20 border-x p-6 grid lg:grid-cols-3 gap-6">
            {/* AI Career Advisor */}
            <Card className="lg:col-span-2 hover-glow-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  AI Career Advisor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Chat Messages */}
                <div className="space-y-3 h-48 overflow-y-auto">
                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-hero flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="h-4 w-4 text-white" />
                    </div>
                    <div className="bg-primary/10 rounded-lg p-3 max-w-xs">
                      <p className="text-sm">Based on your interests in AI and machine learning, I recommend focusing on Python, TensorFlow, and data structures. Would you like a detailed roadmap?</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3 justify-end">
                    <div className="bg-muted rounded-lg p-3 max-w-xs">
                      <p className="text-sm">Yes, please create a 6-month roadmap for becoming an AI engineer.</p>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4 text-secondary-foreground" />
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-hero flex items-center justify-center flex-shrink-0 animate-pulse-slow">
                      <MessageSquare className="h-4 w-4 text-white" />
                    </div>
                    <div className="bg-primary/10 rounded-lg p-3">
                      <p className="text-sm text-muted-foreground">AI is typing...</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <input 
                    placeholder="Ask me anything about your career..." 
                    className="flex-1 px-3 py-2 border rounded-lg bg-background text-sm"
                  />
                  <Button size="sm" className="bg-gradient-hero">Send</Button>
                </div>
              </CardContent>
            </Card>

            {/* Skill Progress */}
            <Card className="space-y-4 hover-glow-secondary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-secondary" />
                  Current Learning Path
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Python Programming</span>
                    <span className="text-primary font-medium">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Machine Learning</span>
                    <span className="text-secondary font-medium">60%</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Data Structures</span>
                    <span className="text-accent font-medium">40%</span>
                  </div>
                  <Progress value={40} className="h-2" />
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Recommended Next Steps</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 bg-primary rounded-full" />
                      Complete Python OOP concepts
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 bg-secondary rounded-full" />
                      Start TensorFlow basics
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 bg-accent rounded-full" />
                      Practice coding challenges
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dashboard Footer */}
          <div className="bg-card border rounded-b-2xl p-6 shadow-elegant">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <Calendar className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Next Session</p>
                <p className="text-xs text-muted-foreground">Python Workshop - 2:00 PM</p>
              </div>
              
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <Award className="h-6 w-6 mx-auto mb-2 text-secondary" />
                <p className="text-sm font-medium">Latest Badge</p>
                <p className="text-xs text-muted-foreground">Python Expert</p>
              </div>
              
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <TrendingUp className="h-6 w-6 mx-auto mb-2 text-accent" />
                <p className="text-sm font-medium">Career Growth</p>
                <p className="text-xs text-muted-foreground">+15% this month</p>
              </div>
              
              <div className="text-center p-4 bg-muted/30 rounded-lg">
                <Target className="h-6 w-6 mx-auto mb-2 text-purple-500" />
                <p className="text-sm font-medium">Goal Progress</p>
                <p className="text-xs text-muted-foreground">68% to AI Engineer</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <Button size="lg" className="bg-gradient-hero hover-glow-primary">
            Experience Your Dashboard
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;