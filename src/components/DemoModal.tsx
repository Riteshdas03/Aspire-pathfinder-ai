import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Brain, 
  Target, 
  TrendingUp, 
  MessageSquare, 
  BarChart3, 
  Users, 
  BookOpen,
  Award
} from 'lucide-react';

interface DemoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const demoSlides = [
  {
    id: 'intro',
    title: 'Welcome to Aspire AI',
    description: 'Your personalized career guidance platform powered by advanced AI technology.',
    icon: Brain,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
    features: [
      'AI-powered career recommendations',
      'Personalized learning paths',
      'Real-time market insights',
      'Comprehensive progress tracking'
    ]
  },
  {
    id: 'career-advisor',
    title: 'AI Career Advisor',
    description: 'Get personalized career recommendations based on your skills, interests, and market demand.',
    icon: Brain,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    features: [
      'Skills assessment & analysis',
      'Career path recommendations',
      'Match percentage scoring',
      'Industry demand insights'
    ]
  },
  {
    id: 'skill-roadmaps',
    title: 'Skill Roadmaps',
    description: 'Follow customized learning paths with step-by-step guidance to achieve your career goals.',
    icon: Target,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    features: [
      'Personalized learning paths',
      'Step-by-step guidance',
      'Progress tracking',
      'Milestone achievements'
    ]
  },
  {
    id: 'market-insights',
    title: 'Market Insights',
    description: 'Stay updated with real-time job market trends, salary data, and demand forecasts.',
    icon: TrendingUp,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    features: [
      'Real-time job market data',
      'Salary benchmarking',
      'Skills demand analysis',
      'Growth projections'
    ]
  },
  {
    id: 'chat-assistant',
    title: 'AI Chat Assistant',
    description: 'Ask questions about careers, skills, and get instant AI-powered guidance 24/7.',
    icon: MessageSquare,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    features: [
      '24/7 AI support',
      'Instant career guidance',
      'Personalized responses',
      'Conversation history'
    ]
  },
  {
    id: 'mentor-network',
    title: 'Mentor Network',
    description: 'Connect with industry mentors and professionals for guidance and networking.',
    icon: Users,
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    features: [
      'Industry expert mentors',
      'One-on-one guidance',
      'Networking opportunities',
      'Session scheduling'
    ]
  },
  {
    id: 'analytics',
    title: 'Analytics Dashboard',
    description: 'Get detailed insights into your learning patterns, strengths, and areas for improvement.',
    icon: BarChart3,
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
    features: [
      'Learning analytics',
      'Progress visualization',
      'Strength assessment',
      'Performance insights'
    ]
  }
];

const DemoModal = ({ open, onOpenChange }: DemoModalProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % demoSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + demoSlides.length) % demoSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const resetDemo = () => {
    setCurrentSlide(0);
    setShowVideo(false);
  };

  const handleClose = () => {
    resetDemo();
    onOpenChange(false);
  };

  const currentSlideData = demoSlides[currentSlide];
  const IconComponent = currentSlideData.icon;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[80vh] p-0 gap-0 animate-scale-in">
        <DialogHeader className="px-6 py-4 border-b bg-gradient-to-r from-primary/5 to-secondary/5">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold">
              Platform Demo
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="flex flex-1 overflow-hidden">
          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {showVideo ? (
              /* Video Section */
              <div className="flex-1 bg-black flex items-center justify-center">
                <div className="text-center text-white space-y-4">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">Demo Video Coming Soon</h3>
                  <p className="text-white/80">
                    In the meantime, explore our interactive walkthrough
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setShowVideo(false)}
                    className="mt-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    View Interactive Demo
                  </Button>
                </div>
              </div>
            ) : (
              /* Interactive Slides */
              <div className="flex-1 p-6 overflow-auto">
                <div className="max-w-2xl mx-auto space-y-8 animate-fade-in">
                  {/* Slide Header */}
                  <div className="text-center space-y-4">
                    <div className={`w-20 h-20 ${currentSlideData.bgColor} rounded-2xl flex items-center justify-center mx-auto animate-scale-in`}>
                      <IconComponent className={`h-10 w-10 ${currentSlideData.color}`} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold mb-2">{currentSlideData.title}</h2>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {currentSlideData.description}
                      </p>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {currentSlideData.features.map((feature, index) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors animate-slide-in"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className={`w-2 h-2 ${currentSlideData.color.replace('text-', 'bg-')} rounded-full`} />
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Demo Illustration */}
                  <div className="bg-gradient-to-br from-muted/20 to-muted/40 rounded-2xl p-8 text-center animate-fade-in">
                    <div className={`w-16 h-16 ${currentSlideData.bgColor} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className={`h-8 w-8 ${currentSlideData.color}`} />
                    </div>
                    <p className="text-muted-foreground">
                      Interactive demo coming soon. Sign up to experience the full platform!
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="p-6 border-t bg-muted/20">
              {!showVideo && (
                <div className="flex items-center justify-between max-w-2xl mx-auto">
                  {/* Previous Button */}
                  <Button
                    variant="outline"
                    onClick={prevSlide}
                    disabled={currentSlide === 0}
                    className="flex items-center gap-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </Button>

                  {/* Slide Indicators */}
                  <div className="flex items-center gap-2">
                    {demoSlides.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentSlide
                            ? 'bg-primary w-6'
                            : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Next Button */}
                  <Button
                    onClick={nextSlide}
                    disabled={currentSlide === demoSlides.length - 1}
                    className="flex items-center gap-2"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex justify-center gap-4 mt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowVideo(!showVideo)}
                  className="flex items-center gap-2"
                >
                  <Play className="h-4 w-4" />
                  {showVideo ? 'View Slides' : 'Watch Video'}
                </Button>
                <Button onClick={handleClose} className="bg-gradient-hero">
                  Get Started
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar - Hidden on mobile */}
          <div className="hidden lg:block w-80 border-l bg-muted/20 p-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Features Overview</h3>
              <div className="space-y-2">
                {demoSlides.map((slide, index) => {
                  const SlideIcon = slide.icon;
                  return (
                    <button
                      key={slide.id}
                      onClick={() => goToSlide(index)}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all hover:bg-muted/50 ${
                        index === currentSlide
                          ? 'bg-primary/10 border border-primary/20'
                          : 'hover:bg-muted/30'
                      }`}
                    >
                      <div className={`w-8 h-8 ${slide.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <SlideIcon className={`h-4 w-4 ${slide.color}`} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-sm truncate">
                          {slide.title}
                        </div>
                        {index === currentSlide && (
                          <Badge variant="secondary" className="mt-1 text-xs">
                            Current
                          </Badge>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemoModal;