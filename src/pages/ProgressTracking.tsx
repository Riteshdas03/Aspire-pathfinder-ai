import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';
import { 
  Award, 
  TrendingUp, 
  Target, 
  Calendar,
  Flame,
  Star,
  Trophy,
  CheckCircle,
  BarChart3,
  Clock
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import Breadcrumbs from '@/components/shared/Breadcrumbs';

interface UserProgress {
  id: string;
  activity_type: string;
  activity_id: string;
  points_earned: number;
  completed_at: string;
}

interface Achievement {
  id: string;
  achievement_type: string;
  achievement_name: string;
  description: string;
  icon: string;
  earned_at: string;
}

const ProgressTracking = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPoints: 0,
    currentStreak: 15,
    completedTasks: 24,
    skillsMastered: 3,
    weeklyGoal: 80,
    weeklyProgress: 65
  });

  // Mock data for charts
  const weeklyProgressData = [
    { day: 'Mon', points: 12, tasks: 2 },
    { day: 'Tue', points: 19, tasks: 3 },
    { day: 'Wed', points: 8, tasks: 1 },
    { day: 'Thu', points: 25, tasks: 4 },
    { day: 'Fri', points: 18, tasks: 3 },
    { day: 'Sat', points: 15, tasks: 2 },
    { day: 'Sun', points: 22, tasks: 3 }
  ];

  const skillProgressData = [
    { skill: 'JavaScript', progress: 85, color: '#FFD700' },
    { skill: 'React', progress: 70, color: '#61DAFB' },
    { skill: 'CSS', progress: 90, color: '#1572B6' },
    { skill: 'Node.js', progress: 45, color: '#339933' }
  ];

  const activityData = [
    { name: 'Roadmap Tasks', value: 65, color: 'hsl(var(--primary))' },
    { name: 'Resources Completed', value: 20, color: 'hsl(var(--secondary))' },
    { name: 'Community Posts', value: 10, color: 'hsl(var(--accent))' },
    { name: 'Assessments', value: 5, color: 'hsl(var(--muted))' }
  ];

  const mockAchievements: Achievement[] = [
    {
      id: '1',
      achievement_type: 'milestone',
      achievement_name: 'First Steps',
      description: 'Completed your first learning task',
      icon: '🎯',
      earned_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '2',
      achievement_type: 'streak',
      achievement_name: 'Week Warrior',
      description: 'Maintained a 7-day learning streak',
      icon: '🔥',
      earned_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: '3',
      achievement_type: 'skill',
      achievement_name: 'JavaScript Master',
      description: 'Achieved 80% proficiency in JavaScript',
      icon: '⚡',
      earned_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];

  useEffect(() => {
    loadProgressData();
  }, [user]);

  const loadProgressData = async () => {
    if (!user) return;

    try {
      // For now, use mock data
      setAchievements(mockAchievements);
      
      // Calculate total points from mock weekly data
      const totalPoints = weeklyProgressData.reduce((sum, day) => sum + day.points, 0);
      setStats(prev => ({ ...prev, totalPoints }));
      
      toast({
        title: "Progress Loaded",
        description: "Your learning progress has been updated.",
      });
    } catch (error) {
      console.error('Error loading progress:', error);
      toast({
        title: "Error",
        description: "Failed to load progress data. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading your progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Breadcrumbs />
      
      <main className="container py-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Award className="h-8 w-8 text-primary animate-pulse-slow" />
              <h1 className="text-3xl font-bold text-gradient-primary">Progress Tracking</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Monitor your learning progress with achievements, badges, and milestone celebrations.
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="text-center hover-glow-primary">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-2">
                  <Trophy className="h-8 w-8 text-yellow-500" />
                </div>
                <p className="text-2xl font-bold text-primary">{stats.totalPoints}</p>
                <p className="text-sm text-muted-foreground">Total Points</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-glow-secondary">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-2">
                  <Flame className="h-8 w-8 text-orange-500" />
                </div>
                <p className="text-2xl font-bold text-secondary">{stats.currentStreak}</p>
                <p className="text-sm text-muted-foreground">Day Streak</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-glow-accent">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
                <p className="text-2xl font-bold text-accent">{stats.completedTasks}</p>
                <p className="text-sm text-muted-foreground">Tasks Done</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-2">
                  <Star className="h-8 w-8 text-purple-500" />
                </div>
                <p className="text-2xl font-bold text-purple-500">{stats.skillsMastered}</p>
                <p className="text-sm text-muted-foreground">Skills Mastered</p>
              </CardContent>
            </Card>
          </div>

          {/* Weekly Goal Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Weekly Goal Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">This week's learning goal</span>
                <span className="text-sm text-muted-foreground">
                  {stats.weeklyProgress}/{stats.weeklyGoal} points
                </span>
              </div>
              <Progress value={(stats.weeklyProgress / stats.weeklyGoal) * 100} className="h-3" />
              <p className="text-sm text-muted-foreground">
                You're {stats.weeklyGoal - stats.weeklyProgress} points away from your weekly goal! 🎯
              </p>
            </CardContent>
          </Card>

          {/* Charts Section */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Weekly Activity Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-600" />
                  Weekly Learning Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={weeklyProgressData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="points" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={2}
                      name="Points Earned"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Activity Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Activity Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={activityData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {activityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Skill Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-purple-600" />
                Skill Mastery Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {skillProgressData.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{skill.skill}</span>
                    <span className="text-sm text-muted-foreground">{skill.progress}%</span>
                  </div>
                  <Progress value={skill.progress} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Achievements */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-yellow-600" />
                  Recent Achievements
                </CardTitle>
                <Badge className="bg-primary">{achievements.length} Total</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="text-center p-4 bg-muted/30 rounded-lg">
                    <div className="text-4xl mb-2">{achievement.icon}</div>
                    <h4 className="font-semibold mb-1">{achievement.achievement_name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                    <p className="text-xs text-muted-foreground">
                      Earned {new Date(achievement.earned_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Continue Learning
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Button asChild className="h-auto p-4 flex-col gap-2">
                  <Link to="/skill-roadmaps">
                    <Target className="h-6 w-6" />
                    <span>Continue Active Roadmap</span>
                    <span className="text-xs opacity-80">Frontend Development - 65% complete</span>
                  </Link>
                </Button>
                
                <Button variant="outline" asChild className="h-auto p-4 flex-col gap-2">
                  <Link to="/learning-resources">
                    <Award className="h-6 w-6" />
                    <span>Find New Resources</span>
                    <span className="text-xs opacity-80">Boost your learning progress</span>
                  </Link>
                </Button>
                
                <Button variant="outline" asChild className="h-auto p-4 flex-col gap-2">
                  <Link to="/community">
                    <TrendingUp className="h-6 w-6" />
                    <span>Share Progress</span>
                    <span className="text-xs opacity-80">Connect with other learners</span>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default ProgressTracking;