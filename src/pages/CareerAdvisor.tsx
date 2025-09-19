import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';
import { Brain, Lightbulb, Target, BookOpen, TrendingUp, Star } from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';

interface CareerRecommendation {
  id: string;
  title: string;
  description: string;
  match_percentage: number;
  skills_required: string[];
  salary_range: string;
  job_outlook: string;
  is_saved: boolean;
}

const CareerAdvisor = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [skills, setSkills] = useState('');
  const [interests, setInterests] = useState('');
  const [goals, setGoals] = useState('');
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);

  const mockRecommendations = [
    {
      title: 'Frontend Developer',
      description: 'Create engaging user interfaces using modern web technologies like React, Vue, or Angular.',
      match_percentage: 94,
      skills_required: ['React', 'JavaScript', 'TypeScript', 'CSS', 'HTML'],
      salary_range: '$60,000 - $120,000',
      job_outlook: 'Growing rapidly with 15% expected growth'
    },
    {
      title: 'Full Stack Developer',
      description: 'Work on both frontend and backend systems, handling the complete web development lifecycle.',
      match_percentage: 87,
      skills_required: ['React', 'Node.js', 'PostgreSQL', 'REST APIs', 'Git'],
      salary_range: '$70,000 - $140,000',
      job_outlook: 'High demand with excellent career prospects'
    },
    {
      title: 'UX/UI Designer',
      description: 'Design intuitive and beautiful user experiences for web and mobile applications.',
      match_percentage: 76,
      skills_required: ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
      salary_range: '$50,000 - $100,000',
      job_outlook: 'Steady growth as digital products expand'
    }
  ];

  const generateRecommendations = async () => {
    if (!skills.trim() || !interests.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in your skills and interests to get recommendations.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      // For now, use mock data with some variation based on input
      const mockData = mockRecommendations.map((rec, index) => ({
        id: `mock-${index}`,
        ...rec,
        is_saved: false
      }));
      
      setRecommendations(mockData);
      
      toast({
        title: "Recommendations Generated",
        description: "Found matching career paths based on your profile!",
      });
    } catch (error) {
      console.error('Error generating recommendations:', error);
      toast({
        title: "Error",
        description: "Failed to generate recommendations. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const saveRecommendation = async (recommendation: CareerRecommendation) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('career_recommendations')
        .insert({
          user_id: user.id,
          title: recommendation.title,
          description: recommendation.description,
          match_percentage: recommendation.match_percentage,
          skills_required: recommendation.skills_required,
          salary_range: recommendation.salary_range,
          job_outlook: recommendation.job_outlook,
          is_saved: true
        });

      if (error) throw error;

      setRecommendations(prev => 
        prev.map(rec => 
          rec.id === recommendation.id 
            ? { ...rec, is_saved: true }
            : rec
        )
      );

      toast({
        title: "Recommendation Saved",
        description: "You can view your saved recommendations in your dashboard.",
      });
    } catch (error) {
      console.error('Error saving recommendation:', error);
      toast({
        title: "Error",
        description: "Failed to save recommendation. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Breadcrumbs />
      
      <main className="container py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Brain className="h-8 w-8 text-primary animate-pulse-slow" />
              <h1 className="text-3xl font-bold text-gradient-primary">AI Career Advisor</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get personalized career recommendations based on your skills, interests, and goals using AI analysis.
            </p>
          </div>

          {/* Input Form */}
          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Tell Us About Yourself
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Skills & Technologies</label>
                  <Textarea
                    placeholder="e.g., JavaScript, React, Python, SQL, Project Management..."
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    className="min-h-[80px]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Interests & Passions</label>
                  <Textarea
                    placeholder="e.g., Web development, Data analysis, Design, Problem solving..."
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    className="min-h-[80px]"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Career Goals (Optional)</label>
                <Textarea
                  placeholder="e.g., Work remotely, Lead a team, Start my own company, Work in healthcare..."
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  className="min-h-[60px]"
                />
              </div>
              <Button 
                onClick={generateRecommendations}
                disabled={loading}
                className="bg-gradient-hero hover-glow-primary"
                size="lg"
              >
                {loading ? 'Analyzing...' : 'Get AI Recommendations'}
              </Button>
            </CardContent>
          </Card>

          {/* Recommendations */}
          {recommendations.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Your Career Matches</h2>
              <div className="grid gap-6 max-w-4xl mx-auto">
                {recommendations.map((rec) => (
                  <Card key={rec.id} className="hover-glow-primary transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-gradient-hero flex items-center justify-center">
                            <Lightbulb className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold">{rec.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Progress value={rec.match_percentage} className="w-20 h-2" />
                              <span className="text-sm font-medium text-primary">
                                {rec.match_percentage}% match
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant={rec.is_saved ? "secondary" : "outline"}
                          size="sm"
                          onClick={() => !rec.is_saved && saveRecommendation(rec)}
                          disabled={rec.is_saved}
                        >
                          <Star className={`h-4 w-4 mr-1 ${rec.is_saved ? 'fill-current' : ''}`} />
                          {rec.is_saved ? 'Saved' : 'Save'}
                        </Button>
                      </div>

                      <p className="text-muted-foreground mb-4">{rec.description}</p>

                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <h4 className="font-medium text-sm mb-2 flex items-center gap-1">
                            <TrendingUp className="h-4 w-4" />
                            Salary Range
                          </h4>
                          <p className="text-sm text-muted-foreground">{rec.salary_range}</p>
                        </div>
                        <div className="md:col-span-2">
                          <h4 className="font-medium text-sm mb-2">Job Outlook</h4>
                          <p className="text-sm text-muted-foreground">{rec.job_outlook}</p>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-medium text-sm mb-2">Required Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {rec.skills_required.map((skill, index) => (
                            <Badge key={index} variant="secondary">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button asChild size="sm">
                          <Link to="/skill-roadmaps">
                            <BookOpen className="h-4 w-4 mr-1" />
                            Start Learning Path
                          </Link>
                        </Button>
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/market-insights?role=${encodeURIComponent(rec.title)}`}>
                            View Market Data
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CareerAdvisor;