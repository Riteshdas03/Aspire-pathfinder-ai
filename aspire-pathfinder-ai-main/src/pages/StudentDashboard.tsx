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
  BookOpen, 
  Target, 
  MessageSquare, 
  Award,
  TrendingUp,
  Clock,
  CheckCircle,
  Star,
  Calendar,
  ArrowRight,
  Play,
  Users
} from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';

interface DashboardData {
  activeRoadmap: {
    id: string;
    title: string;
    progress: number;
    nextTask: string;
  } | null;
  upcomingTasks: Array<{
    id: string;
    title: string;
    roadmapTitle: string;
    dueDate: string;
    estimatedHours: number;
  }>;
  savedResources: Array<{
    id: string;
    title: string;
    type: string;
    savedAt: string;
  }>;
  recentChats: Array<{
    id: string;
    title: string;
    lastMessage: string;
    updatedAt: string;
  }>;
  weeklyStats: {
    pointsEarned: number;
    tasksCompleted: number;
    streakDays: number;
    studyHours: number;
  };
}

const StudentDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const mockDashboardData: DashboardData = {
    activeRoadmap: {
      id: 'roadmap-1',
      title: 'Frontend Web Development',
      progress: 65,
      nextTask: 'JavaScript Fundamentals - Arrays and Objects'
    },
    upcomingTasks: [
      {
        id: 'task-1',
        title: 'Complete React Components Exercise',
        roadmapTitle: 'Frontend Web Development',
        dueDate: '2024-01-15',
        estimatedHours: 3
      },
      {
        id: 'task-2',
        title: 'CSS Grid Layout Project',
        roadmapTitle: 'Frontend Web Development',
        dueDate: '2024-01-17',
        estimatedHours: 2
      },
      {
        id: 'task-3',
        title: 'JavaScript DOM Manipulation',
        roadmapTitle: 'Frontend Web Development',
        dueDate: '2024-01-20',
        estimatedHours: 4
      }
    ],
    savedResources: [
      {
        id: 'resource-1',
        title: 'React Official Documentation',
        type: 'tutorial',
        savedAt: '2024-01-10'
      },
      {
        id: 'resource-2',
        title: 'CSS Flexbox Complete Guide',
        type: 'article',
        savedAt: '2024-01-09'
      },
      {
        id: 'resource-3',
        title: 'JavaScript ES6 Features',
        type: 'video',
        savedAt: '2024-01-08'
      }
    ],
    recentChats: [
      {
        id: 'chat-1',
        title: 'Career Planning Discussion',
        lastMessage: 'Based on your interests in AI and machine learning...',
        updatedAt: '2024-01-11'
      },
      {
        id: 'chat-2',
        title: 'React Learning Help',
        lastMessage: 'I recommend starting with functional components...',
        updatedAt: '2024-01-10'
      }
    ],
    weeklyStats: {
      pointsEarned: 145,
      tasksCompleted: 8,
      streakDays: 5,
      studyHours: 12
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    try {
      // For now, use mock data
      setDashboardData(mockDashboardData);
      
      toast({
        title: "Dashboard Updated",
        description: "Your personal dashboard has been refreshed.",
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast({
        title: "Error",
        description: "Failed to load dashboard data. Please try again.",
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
          <Target className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading your personal dashboard...</p>
        </div>
      </div>
    );
  }

  if (!dashboardData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-2">No data available</h3>
          <p className="text-muted-foreground">Please try refreshing the page.</p>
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
              <Target className="h-8 w-8 text-primary animate-pulse-slow" />
              <h1 className="text-3xl font-bold text-gradient-primary">Student Dashboard</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your personal control center - track progress, manage tasks, and stay on top of your learning journey.
            </p>
          </div>

          {/* Weekly Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="text-center hover-glow-primary">
              <CardContent className="p-4">
                <Award className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
                <p className="text-xl font-bold text-primary">{dashboardData.weeklyStats.pointsEarned}</p>
                <p className="text-xs text-muted-foreground">Points This Week</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-glow-secondary">
              <CardContent className="p-4">
                <CheckCircle className="h-6 w-6 mx-auto mb-2 text-green-500" />
                <p className="text-xl font-bold text-secondary">{dashboardData.weeklyStats.tasksCompleted}</p>
                <p className="text-xs text-muted-foreground">Tasks Completed</p>
              </CardContent>
            </Card>

            <Card className="text-center hover-glow-accent">
              <CardContent className="p-4">
                <TrendingUp className="h-6 w-6 mx-auto mb-2 text-orange-500" />
                <p className="text-xl font-bold text-accent">{dashboardData.weeklyStats.streakDays}</p>
                <p className="text-xs text-muted-foreground">Day Streak</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-4">
                <Clock className="h-6 w-6 mx-auto mb-2 text-blue-500" />
                <p className="text-xl font-bold text-blue-500">{dashboardData.weeklyStats.studyHours}h</p>
                <p className="text-xs text-muted-foreground">Study Time</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Active Roadmap */}
            <div className="lg:col-span-2 space-y-6">
              {dashboardData.activeRoadmap && (
                <Card className="hover-glow-primary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5 text-primary" />
                      Active Learning Path
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold">{dashboardData.activeRoadmap.title}</h3>
                        <Badge className="bg-primary">{dashboardData.activeRoadmap.progress}%</Badge>
                      </div>
                      <Progress value={dashboardData.activeRoadmap.progress} className="h-2" />
                    </div>

                    <div className="bg-muted/30 p-4 rounded-lg">
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <Play className="h-4 w-4 text-primary" />
                        Next Task
                      </h4>
                      <p className="text-sm text-muted-foreground">{dashboardData.activeRoadmap.nextTask}</p>
                    </div>

                    <div className="flex gap-3">
                      <Button asChild>
                        <Link to="/skill-roadmaps">
                          Continue Learning
                          <ArrowRight className="h-4 w-4 ml-2" />
                        </Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link to="/progress-tracking">View Progress</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Upcoming Tasks */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-secondary" />
                    Upcoming Tasks
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {dashboardData.upcomingTasks.map((task) => (
                      <div key={task.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{task.title}</h4>
                          <p className="text-xs text-muted-foreground">{task.roadmapTitle}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-medium">{new Date(task.dueDate).toLocaleDateString()}</p>
                          <p className="text-xs text-muted-foreground">{task.estimatedHours}h estimated</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <Link to="/skill-roadmaps">View All Tasks</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Saved Resources */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-accent" />
                    Saved Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {dashboardData.savedResources.map((resource) => (
                      <div key={resource.id} className="p-3 bg-muted/30 rounded-lg">
                        <h4 className="font-medium text-sm">{resource.title}</h4>
                        <div className="flex items-center justify-between mt-1">
                          <Badge variant="outline" className="text-xs">
                            {resource.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {new Date(resource.savedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <Link to="/learning-resources">Browse More</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Recent Chat Threads */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-purple-500" />
                    Recent AI Chats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {dashboardData.recentChats.map((chat) => (
                      <div key={chat.id} className="p-3 bg-muted/30 rounded-lg">
                        <h4 className="font-medium text-sm">{chat.title}</h4>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-1">
                          {chat.lastMessage}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          {new Date(chat.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4" asChild>
                    <Link to="/chat-assistant">Continue Chat</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <Link to="/career-advisor">
                      <Target className="h-4 w-4 mr-2" />
                      Get Career Advice
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <Link to="/market-insights">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Check Market Trends
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start" asChild>
                    <Link to="/community">
                      <Users className="h-4 w-4 mr-2" />
                      Join Community
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* No Active Roadmap State */}
          {!dashboardData.activeRoadmap && (
            <Card className="text-center py-12">
              <CardContent>
                <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Start Your Learning Journey</h3>
                <p className="text-muted-foreground mb-4">
                  Create your first learning roadmap to unlock personalized tracking and guidance.
                </p>
                <div className="flex gap-3 justify-center">
                  <Button className="bg-gradient-hero" asChild>
                    <Link to="/career-advisor">Get Career Recommendations</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link to="/skill-roadmaps">Browse Roadmaps</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;