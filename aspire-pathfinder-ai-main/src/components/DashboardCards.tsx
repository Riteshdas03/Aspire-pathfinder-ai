import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Target, 
  TrendingUp, 
  MessageSquare,
  BookOpen,
  Award,
  Users,
  BarChart3
} from 'lucide-react';

const dashboardCards = [
  {
    title: 'AI Career Advisor',
    description: 'Get personalized career recommendations based on your skills, interests, and market demand using advanced AI algorithms.',
    icon: Brain,
    path: '/career-advisor',
    badge: 'AI-Powered',
    color: 'hover-glow-primary'
  },
  {
    title: 'Skill Roadmaps',
    description: 'Receive customized learning paths with step-by-step guidance to achieve your career goals effectively.',
    icon: Target,
    path: '/skill-roadmaps',
    badge: 'Personalized',
    color: 'hover-glow-secondary'
  },
  {
    title: 'Market Insights',
    description: 'Stay updated with real-time job market trends, salary data, and demand forecasts for different career paths.',
    icon: TrendingUp,
    path: '/market-insights',
    badge: 'Real-time',
    color: 'hover-glow-accent'
  },
  {
    title: 'AI Chat Assistant',
    description: 'Ask questions about careers, skills, and get instant AI-powered guidance available 24/7.',
    icon: MessageSquare,
    path: '/chat-assistant',
    badge: '24/7 Support',
    color: 'hover-glow-primary'
  },
  {
    title: 'Learning Resources',
    description: 'Access curated courses, tutorials, and resources tailored to your chosen career path.',
    icon: BookOpen,
    path: '/learning-resources',
    badge: 'Curated',
    color: 'hover-glow-secondary'
  },
  {
    title: 'Progress Tracking',
    description: 'Monitor your learning progress with achievements, badges, and milestone celebrations.',
    icon: Award,
    path: '/progress-tracking',
    badge: 'Gamified',
    color: 'hover-glow-accent'
  },
  {
    title: 'Community',
    description: 'Connect with fellow learners, share experiences, and get support on your career journey.',
    icon: Users,
    path: '/community',
    badge: 'Community',
    color: 'hover-glow-primary'
  },
  {
    title: 'Mentor Network',
    description: 'Connect with industry mentors and professionals for guidance and networking opportunities.',
    icon: Users,
    path: '/mentor-network',
    badge: 'Community',
    color: 'hover-glow-secondary'
  },
  {
    title: 'Analytics Dashboard',
    description: 'Get detailed insights into your learning patterns, strengths, and areas for improvement.',
    icon: BarChart3,
    path: '/analytics-dashboard',
    badge: 'Insights',
    color: 'hover-glow-accent'
  }
];

const DashboardCards = () => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {dashboardCards.map((card) => {
        const IconComponent = card.icon;
        return (
          <Link key={card.title} to={card.path} className="block">
            <Card className={`h-full transition-all cursor-pointer ${card.color} group`}>
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 rounded-lg bg-gradient-hero flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {card.badge}
                  </span>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {card.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
};

export default DashboardCards;