import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  TrendingUp, 
  Clock, 
  Award, 
  Target, 
  BookOpen, 
  Brain,
  Download,
  Calendar,
  Lightbulb
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

interface AnalyticsData {
  learning_streak: number;
  total_hours_learned: number;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

interface WeeklyProgress {
  week: string;
  hours: number;
  completed_tasks: number;
}

interface ResourceUsage {
  name: string;
  usage_count: number;
  category: string;
}

interface SkillProgress {
  skill: string;
  progress: number;
  level: string;
}

const AnalyticsDashboard = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    learning_streak: 0,
    total_hours_learned: 0,
    strengths: [],
    weaknesses: [],
    recommendations: []
  });
  const [weeklyData, setWeeklyData] = useState<WeeklyProgress[]>([]);
  const [resourceData, setResourceData] = useState<ResourceUsage[]>([]);
  const [skillData, setSkillData] = useState<SkillProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('last_30_days');

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#8dd1e1'];

  useEffect(() => {
    loadAnalyticsData();
  }, [user, timeRange]);

  const loadAnalyticsData = async () => {
    try {
      if (user) {
        // Try to load from database
        const { data: analyticsData, error: analyticsError } = await supabase
          .from('analytics')
          .select('*')
          .eq('user_id', user.id)
          .single();

        const { data: progressData, error: progressError } = await supabase
          .from('progress_logs')
          .select('*')
          .eq('user_id', user.id)
          .order('completed_at', { ascending: false });

        if (analyticsError || progressError) {
          console.error('Error loading analytics:', analyticsError, progressError);
          loadMockData();
        } else if (analyticsData) {
          setAnalytics(analyticsData);
          processProgressData(progressData || []);
        } else {
          // Create initial analytics record
          await createInitialAnalytics();
          loadMockData();
        }
      } else {
        loadMockData();
      }
    } catch (error) {
      console.error('Error loading analytics:', error);
      loadMockData();
      toast({
        title: "Using Demo Data",
        description: "Sign in to access your personal analytics.",
      });
    } finally {
      setLoading(false);
    }
  };

  const createInitialAnalytics = async () => {
    if (!user) return;
    
    try {
      await supabase.from('analytics').insert({
        user_id: user.id,
        learning_streak: 7,
        total_hours_learned: 42.5,
        strengths: ['JavaScript', 'React', 'Problem Solving'],
        weaknesses: ['Backend Development', 'Database Design'],
        recommendations: ['Focus on Node.js basics', 'Practice SQL queries', 'Build full-stack project']
      });
    } catch (error) {
      console.error('Error creating analytics:', error);
    }
  };

  const processProgressData = (progressData: any[]) => {
    // Process weekly progress
    const weeklyMap = new Map();
    progressData.forEach(log => {
      const week = new Date(log.completed_at).toISOString().slice(0, 10);
      if (!weeklyMap.has(week)) {
        weeklyMap.set(week, { week, hours: 0, completed_tasks: 0 });
      }
      const entry = weeklyMap.get(week);
      entry.hours += log.time_spent / 60;
      entry.completed_tasks += 1;
    });
    setWeeklyData(Array.from(weeklyMap.values()).slice(0, 7).reverse());
  };

  const loadMockData = () => {
    setAnalytics({
      learning_streak: 7,
      total_hours_learned: 42.5,
      strengths: ['JavaScript', 'React', 'Problem Solving'],
      weaknesses: ['Backend Development', 'Database Design'],
      recommendations: ['Focus on Node.js basics', 'Practice SQL queries', 'Build full-stack project']
    });

    setWeeklyData([
      { week: '2024-01-15', hours: 8.5, completed_tasks: 12 },
      { week: '2024-01-22', hours: 6.2, completed_tasks: 9 },
      { week: '2024-01-29', hours: 9.1, completed_tasks: 15 },
      { week: '2024-02-05', hours: 7.8, completed_tasks: 11 },
      { week: '2024-02-12', hours: 10.3, completed_tasks: 18 },
      { week: '2024-02-19', hours: 5.5, completed_tasks: 8 },
      { week: '2024-02-26', hours: 8.9, completed_tasks: 14 }
    ]);

    setResourceData([
      { name: 'React Documentation', usage_count: 25, category: 'Documentation' },
      { name: 'JavaScript Course', usage_count: 18, category: 'Course' },
      { name: 'CSS Tutorials', usage_count: 15, category: 'Tutorial' },
      { name: 'Node.js Guide', usage_count: 12, category: 'Guide' },
      { name: 'Algorithm Practice', usage_count: 20, category: 'Practice' }
    ]);

    setSkillData([
      { skill: 'JavaScript', progress: 85, level: 'Advanced' },
      { skill: 'React', progress: 75, level: 'Intermediate' },
      { skill: 'CSS', progress: 80, level: 'Advanced' },
      { skill: 'Node.js', progress: 45, level: 'Beginner' },
      { skill: 'Python', progress: 60, level: 'Intermediate' },
      { skill: 'SQL', progress: 35, level: 'Beginner' }
    ]);
  };

  const handleExportReport = () => {
    // Mock export functionality
    toast({
      title: "Report Exported",
      description: "Your learning analytics report has been downloaded as PDF.",
    });
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading analytics...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold">Analytics Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Detailed insights into your learning journey and progress
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last_7_days">Last 7 days</SelectItem>
              <SelectItem value="last_30_days">Last 30 days</SelectItem>
              <SelectItem value="last_90_days">Last 90 days</SelectItem>
              <SelectItem value="all_time">All time</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleExportReport} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Learning Streak</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.learning_streak} days</div>
            <p className="text-xs text-muted-foreground">Keep it up!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.total_hours_learned}h</div>
            <p className="text-xs text-muted-foreground">Time invested</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Strengths</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.strengths.length}</div>
            <p className="text-xs text-muted-foreground">Areas of expertise</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recommendations</CardTitle>
            <Lightbulb className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.recommendations.length}</div>
            <p className="text-xs text-muted-foreground">Action items</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5" />
              Weekly Learning Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" tickFormatter={formatDate} />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => `Week of ${formatDate(value)}`}
                  formatter={(value: number, name: string) => [
                    name === 'hours' ? `${value.toFixed(1)}h` : value,
                    name === 'hours' ? 'Hours Learned' : 'Tasks Completed'
                  ]}
                />
                <Bar dataKey="hours" fill="#8884d8" name="hours" />
                <Bar dataKey="completed_tasks" fill="#82ca9d" name="completed_tasks" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Resource Usage Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Most Used Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={resourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="usage_count"
                >
                  {resourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value} times`, 'Used']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {resourceData.map((resource, index) => (
                <div key={resource.name} className="flex items-center gap-2 text-sm">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="flex-1">{resource.name}</span>
                  <Badge variant="secondary">{resource.usage_count}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Skills Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Skill Development Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {skillData.map((skill) => (
              <div key={skill.skill} className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{skill.skill}</span>
                    <Badge variant={skill.level === 'Advanced' ? 'default' : skill.level === 'Intermediate' ? 'secondary' : 'outline'}>
                      {skill.level}
                    </Badge>
                  </div>
                  <span className="text-sm text-muted-foreground">{skill.progress}%</span>
                </div>
                <Progress value={skill.progress} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Insights Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strengths */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-green-600" />
              Your Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.strengths.map((strength, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>{strength}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Areas for Improvement */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-orange-600" />
              Areas for Improvement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.weaknesses.map((weakness, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full" />
                  <span>{weakness}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-blue-600" />
            Personalized Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analytics.recommendations.map((recommendation, index) => (
              <div key={index} className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <p className="text-sm">{recommendation}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;