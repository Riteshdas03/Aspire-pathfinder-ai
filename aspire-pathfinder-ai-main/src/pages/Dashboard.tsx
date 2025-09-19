import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, BookOpen, Target, Users, TrendingUp, Award } from 'lucide-react';
import DashboardCards from '@/components/DashboardCards';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Brain className="h-8 w-8 text-primary animate-pulse-slow" />
              <div className="absolute inset-0 animate-glow rounded-full opacity-50" />
            </div>
            <span className="text-xl font-bold text-gradient-primary">
              Aspire AI Dashboard
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">
              Welcome back, {user?.user_metadata?.name || user?.email}!
            </h1>
            <p className="text-muted-foreground">
              Ready to continue your career journey? Let's explore what's next for you.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover-glow-primary transition-smooth cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Career Progress</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">75%</div>
                <p className="text-xs text-muted-foreground">
                  +12% from last month
                </p>
              </CardContent>
            </Card>

            <Card className="hover-glow-secondary transition-smooth cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Skills Completed</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-secondary">8</div>
                <p className="text-xs text-muted-foreground">
                  3 more this week
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-accent transition-smooth cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Mentor Sessions</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">4</div>
                <p className="text-xs text-muted-foreground">
                  Next session tomorrow
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Dashboard Cards */}
          <DashboardCards />

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                  <div className="h-2 w-2 bg-primary rounded-full" />
                  <div className="flex-1">
                    <p className="font-medium">Completed JavaScript Fundamentals</p>
                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                  <div className="h-2 w-2 bg-secondary rounded-full" />
                  <div className="flex-1">
                    <p className="font-medium">Mentor session with Sarah Chen</p>
                    <p className="text-sm text-muted-foreground">Yesterday</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                  <div className="h-2 w-2 bg-accent rounded-full" />
                  <div className="flex-1">
                    <p className="font-medium">Updated career profile</p>
                    <p className="text-sm text-muted-foreground">3 days ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;