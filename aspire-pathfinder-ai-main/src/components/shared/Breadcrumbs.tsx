import { ChevronRight, Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const routeNameMap: Record<string, string> = {
  '/': 'Dashboard',
  '/dashboard': 'Dashboard',
  '/career-advisor': 'AI Career Advisor',
  '/skill-roadmaps': 'Skill Roadmaps',
  '/market-insights': 'Market Insights',
  '/chat-assistant': 'AI Chat Assistant',
  '/learning-resources': 'Learning Resources',
  '/progress-tracking': 'Progress Tracking',
  '/community': 'Community',
  '/mentor-network': 'Mentor Network',
  '/analytics-dashboard': 'Analytics Dashboard',
  '/student-dashboard': 'Student Dashboard',
};

const Breadcrumbs = () => {
  const location = useLocation();
  
  if (location.pathname === '/' || location.pathname === '/dashboard') {
    return null;
  }

  const routeName = routeNameMap[location.pathname] || 'Page';

  return (
    <div className="bg-background/95 backdrop-blur border-b">
      <div className="container py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link to="/dashboard" className="hover:text-foreground transition-colors">
              <Home className="h-4 w-4" />
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">{routeName}</span>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Breadcrumbs;