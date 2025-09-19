-- Create mentors table
CREATE TABLE public.mentors (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  expertise TEXT[] NOT NULL DEFAULT '{}',
  bio TEXT,
  experience_years INTEGER DEFAULT 0,
  availability BOOLEAN DEFAULT true,
  domain TEXT NOT NULL, -- AI, Web Dev, Data Science, etc.
  profile_image_url TEXT,
  rating DECIMAL(2,1) DEFAULT 5.0,
  total_mentees INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create mentorship_requests table
CREATE TABLE public.mentorship_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  mentor_id UUID NOT NULL REFERENCES public.mentors(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, approved, rejected, completed
  message TEXT,
  scheduled_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create progress_logs table
CREATE TABLE public.progress_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  roadmap_id UUID REFERENCES public.skill_roadmaps(id) ON DELETE CASCADE,
  step_id UUID, -- Could reference roadmap_tasks if needed
  activity_type TEXT NOT NULL, -- 'roadmap_step', 'resource_view', 'quiz_completion', etc.
  completed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  time_spent INTEGER DEFAULT 0, -- in minutes
  points_earned INTEGER DEFAULT 0
);

-- Create analytics table
CREATE TABLE public.analytics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  strengths TEXT[] DEFAULT '{}',
  weaknesses TEXT[] DEFAULT '{}',
  recommendations TEXT[] DEFAULT '{}',
  learning_streak INTEGER DEFAULT 0,
  total_hours_learned DECIMAL(10,2) DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.mentors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mentorship_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for mentors (public read access)
CREATE POLICY "Anyone can view mentors" 
ON public.mentors 
FOR SELECT 
USING (true);

-- Create RLS policies for mentorship_requests
CREATE POLICY "Users can view their own mentorship requests" 
ON public.mentorship_requests 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own mentorship requests" 
ON public.mentorship_requests 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own mentorship requests" 
ON public.mentorship_requests 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create RLS policies for progress_logs
CREATE POLICY "Users can view their own progress logs" 
ON public.progress_logs 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own progress logs" 
ON public.progress_logs 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for analytics
CREATE POLICY "Users can view their own analytics" 
ON public.analytics 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own analytics" 
ON public.analytics 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own analytics" 
ON public.analytics 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_mentors_updated_at
BEFORE UPDATE ON public.mentors
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_mentorship_requests_updated_at
BEFORE UPDATE ON public.mentorship_requests
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_analytics_updated_at
BEFORE UPDATE ON public.analytics
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();