import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle, 
  Clock, 
  Target,
  PlayCircle,
  ExternalLink
} from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';

interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  order_index: number;
  is_completed: boolean;
  estimated_hours: number;
  resources: string[];
}

interface SkillRoadmap {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty_level: string;
  estimated_duration: string;
  is_active: boolean;
  progress_percentage: number;
  tasks?: RoadmapTask[];
}

const SkillRoadmaps = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [roadmaps, setRoadmaps] = useState<SkillRoadmap[]>([]);
  const [selectedRoadmap, setSelectedRoadmap] = useState<SkillRoadmap | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newRoadmap, setNewRoadmap] = useState({
    title: '',
    description: '',
    category: '',
    difficulty_level: 'beginner',
    estimated_duration: ''
  });

  const mockRoadmaps: SkillRoadmap[] = [
    {
      id: 'mock-1',
      title: 'Frontend Web Development',
      description: 'Complete roadmap to become a skilled frontend developer',
      category: 'Web Development',
      difficulty_level: 'beginner',
      estimated_duration: '3-4 months',
      is_active: true,
      progress_percentage: 65,
      tasks: [
        {
          id: 'task-1',
          title: 'HTML Fundamentals',
          description: 'Learn the basics of HTML structure and semantic elements',
          order_index: 1,
          is_completed: true,
          estimated_hours: 20,
          resources: ['https://developer.mozilla.org/en-US/docs/Web/HTML']
        },
        {
          id: 'task-2',
          title: 'CSS Styling & Layout',
          description: 'Master CSS for styling and responsive layouts',
          order_index: 2,
          is_completed: true,
          estimated_hours: 30,
          resources: ['https://css-tricks.com/']
        },
        {
          id: 'task-3',
          title: 'JavaScript Fundamentals',
          description: 'Learn JavaScript basics, DOM manipulation, and ES6+ features',
          order_index: 3,
          is_completed: false,
          estimated_hours: 40,
          resources: ['https://javascript.info/']
        },
        {
          id: 'task-4',
          title: 'React Framework',
          description: 'Build interactive UIs with React components and hooks',
          order_index: 4,
          is_completed: false,
          estimated_hours: 50,
          resources: ['https://react.dev/learn']
        }
      ]
    },
    {
      id: 'mock-2',
      title: 'Data Analysis with Python',
      description: 'Learn data analysis, visualization, and basic machine learning',
      category: 'Data Science',
      difficulty_level: 'intermediate',
      estimated_duration: '2-3 months',
      is_active: false,
      progress_percentage: 0,
      tasks: []
    }
  ];

  useEffect(() => {
    loadRoadmaps();
  }, [user]);

  const loadRoadmaps = async () => {
    try {
      // For now, use mock data
      setRoadmaps(mockRoadmaps);
    } catch (error) {
      console.error('Error loading roadmaps:', error);
    } finally {
      setLoading(false);
    }
  };

  const createRoadmap = async () => {
    if (!user || !newRoadmap.title.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in the required fields.",
        variant: "destructive"
      });
      return;
    }

    try {
      const mockId = `roadmap-${Date.now()}`;
      const createdRoadmap: SkillRoadmap = {
        id: mockId,
        ...newRoadmap,
        is_active: false,
        progress_percentage: 0
      };

      setRoadmaps(prev => [...prev, createdRoadmap]);
      setShowCreateDialog(false);
      setNewRoadmap({
        title: '',
        description: '',
        category: '',
        difficulty_level: 'beginner',
        estimated_duration: ''
      });

      toast({
        title: "Roadmap Created",
        description: "Your learning roadmap has been created successfully!",
      });
    } catch (error) {
      console.error('Error creating roadmap:', error);
      toast({
        title: "Error",
        description: "Failed to create roadmap. Please try again.",
        variant: "destructive"
      });
    }
  };

  const toggleTaskCompletion = async (roadmapId: string, taskId: string) => {
    setRoadmaps(prev => prev.map(roadmap => {
      if (roadmap.id === roadmapId && roadmap.tasks) {
        const updatedTasks = roadmap.tasks.map(task => 
          task.id === taskId ? { ...task, is_completed: !task.is_completed } : task
        );
        const completedTasks = updatedTasks.filter(task => task.is_completed).length;
        const progressPercentage = Math.round((completedTasks / updatedTasks.length) * 100);
        
        return {
          ...roadmap,
          tasks: updatedTasks,
          progress_percentage: progressPercentage
        };
      }
      return roadmap;
    }));

    toast({
      title: "Progress Updated",
      description: "Task completion status has been updated.",
    });
  };

  const activateRoadmap = (roadmapId: string) => {
    setRoadmaps(prev => prev.map(roadmap => ({
      ...roadmap,
      is_active: roadmap.id === roadmapId
    })));

    toast({
      title: "Roadmap Activated",
      description: "This roadmap is now your active learning path.",
    });
  };

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading your roadmaps...</p>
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
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold text-gradient-primary">Skill Roadmaps</h1>
              </div>
              <p className="text-muted-foreground">
                Create and follow structured learning paths to achieve your career goals.
              </p>
            </div>
            
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-hero hover-glow-primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Roadmap
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Create New Roadmap</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Title *</label>
                    <Input
                      placeholder="e.g., Frontend Development"
                      value={newRoadmap.title}
                      onChange={(e) => setNewRoadmap(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description</label>
                    <Textarea
                      placeholder="Describe what this roadmap covers..."
                      value={newRoadmap.description}
                      onChange={(e) => setNewRoadmap(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <Input
                      placeholder="e.g., Web Development"
                      value={newRoadmap.category}
                      onChange={(e) => setNewRoadmap(prev => ({ ...prev, category: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Difficulty Level</label>
                    <Select 
                      value={newRoadmap.difficulty_level} 
                      onValueChange={(value) => setNewRoadmap(prev => ({ ...prev, difficulty_level: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Estimated Duration</label>
                    <Input
                      placeholder="e.g., 3-4 months"
                      value={newRoadmap.estimated_duration}
                      onChange={(e) => setNewRoadmap(prev => ({ ...prev, estimated_duration: e.target.value }))}
                    />
                  </div>
                  <Button onClick={createRoadmap} className="w-full">
                    Create Roadmap
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Roadmaps Grid */}
          <div className="grid gap-6">
            {roadmaps.map((roadmap) => (
              <Card key={roadmap.id} className={`hover-glow-primary transition-all ${roadmap.is_active ? 'ring-2 ring-primary' : ''}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-xl">{roadmap.title}</CardTitle>
                        {roadmap.is_active && (
                          <Badge className="bg-primary">Active</Badge>
                        )}
                      </div>
                      <p className="text-muted-foreground">{roadmap.description}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Target className="h-4 w-4" />
                          {roadmap.category}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {roadmap.estimated_duration}
                        </div>
                        <Badge variant="secondary" className={getDifficultyColor(roadmap.difficulty_level)}>
                          {roadmap.difficulty_level}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">{roadmap.progress_percentage}%</span>
                    </div>
                    <Progress value={roadmap.progress_percentage} className="h-2" />
                  </div>

                  {/* Tasks */}
                  {roadmap.tasks && roadmap.tasks.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-medium">Learning Tasks</h4>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {roadmap.tasks.map((task) => (
                          <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                            <Checkbox
                              checked={task.is_completed}
                              onCheckedChange={() => toggleTaskCompletion(roadmap.id, task.id)}
                              className="mt-1"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <h5 className={`font-medium ${task.is_completed ? 'line-through text-muted-foreground' : ''}`}>
                                  {task.title}
                                </h5>
                                {task.is_completed && (
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">{task.description}</p>
                              <div className="flex items-center gap-4 mt-2">
                                <span className="text-xs text-muted-foreground">
                                  {task.estimated_hours}h estimated
                                </span>
                                {task.resources.length > 0 && (
                                  <div className="flex gap-2">
                                    {task.resources.map((resource, index) => (
                                      <Button
                                        key={index}
                                        variant="ghost"
                                        size="sm"
                                        className="h-6 px-2 text-xs"
                                        asChild
                                      >
                                        <a href={resource} target="_blank" rel="noopener noreferrer">
                                          <ExternalLink className="h-3 w-3 mr-1" />
                                          Resource
                                        </a>
                                      </Button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t">
                    {!roadmap.is_active && (
                      <Button onClick={() => activateRoadmap(roadmap.id)} size="sm">
                        <PlayCircle className="h-4 w-4 mr-1" />
                        Activate
                      </Button>
                    )}
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/chat-assistant?roadmap=${roadmap.id}`}>
                        Ask AI about this roadmap
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/learning-resources">
                        Find Resources
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {roadmaps.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No roadmaps yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first learning roadmap to start your journey.
              </p>
              <Button onClick={() => setShowCreateDialog(true)} className="bg-gradient-hero">
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Roadmap
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SkillRoadmaps;