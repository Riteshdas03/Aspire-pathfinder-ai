-- Create database schema for career guidance app

-- Career recommendations table
CREATE TABLE public.career_recommendations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  match_percentage INTEGER DEFAULT 0,
  skills_required TEXT[],
  salary_range TEXT,
  job_outlook TEXT,
  recommended_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_saved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Skill roadmaps table
CREATE TABLE public.skill_roadmaps (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  difficulty_level TEXT CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
  estimated_duration TEXT,
  is_active BOOLEAN DEFAULT false,
  progress_percentage INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Roadmap tasks/milestones
CREATE TABLE public.roadmap_tasks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  roadmap_id UUID NOT NULL REFERENCES public.skill_roadmaps(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  order_index INTEGER NOT NULL,
  is_completed BOOLEAN DEFAULT false,
  completion_date TIMESTAMP WITH TIME ZONE,
  estimated_hours INTEGER DEFAULT 0,
  resources TEXT[], -- URLs to learning resources
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Chat conversations
CREATE TABLE public.chat_conversations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT,
  context_type TEXT, -- 'general', 'roadmap', 'career', etc.
  context_id UUID, -- reference to roadmap, career recommendation, etc.
  last_message_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Chat messages
CREATE TABLE public.chat_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  conversation_id UUID NOT NULL REFERENCES public.chat_conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Learning resources
CREATE TABLE public.learning_resources (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID, -- NULL for system/curated resources
  title TEXT NOT NULL,
  description TEXT,
  url TEXT NOT NULL,
  resource_type TEXT CHECK (resource_type IN ('course', 'article', 'video', 'book', 'tutorial')),
  difficulty_level TEXT CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
  tags TEXT[],
  is_curated BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- User progress tracking
CREATE TABLE public.user_progress (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  activity_type TEXT NOT NULL, -- 'roadmap_task', 'resource_completed', 'assessment', etc.
  activity_id UUID, -- reference to roadmap task, resource, etc.
  points_earned INTEGER DEFAULT 0,
  completed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- User achievements/badges
CREATE TABLE public.user_achievements (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  achievement_type TEXT NOT NULL,
  achievement_name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  earned_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Community posts
CREATE TABLE public.community_posts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT,
  upvotes INTEGER DEFAULT 0,
  reply_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Community replies
CREATE TABLE public.community_replies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID NOT NULL REFERENCES public.community_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  content TEXT NOT NULL,
  upvotes INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Market insights data
CREATE TABLE public.market_insights (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  role_title TEXT NOT NULL,
  location TEXT,
  experience_level TEXT,
  salary_min INTEGER,
  salary_max INTEGER,
  job_demand_score INTEGER, -- 1-100
  growth_projection DECIMAL(5,2), -- percentage
  skills_in_demand TEXT[],
  data_source TEXT,
  last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.career_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roadmap_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_replies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.market_insights ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for career_recommendations
CREATE POLICY "Users can view their own career recommendations" 
ON public.career_recommendations FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own career recommendations" 
ON public.career_recommendations FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own career recommendations" 
ON public.career_recommendations FOR UPDATE 
USING (auth.uid() = user_id);

-- Create RLS policies for skill_roadmaps
CREATE POLICY "Users can view their own roadmaps" 
ON public.skill_roadmaps FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own roadmaps" 
ON public.skill_roadmaps FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own roadmaps" 
ON public.skill_roadmaps FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own roadmaps" 
ON public.skill_roadmaps FOR DELETE 
USING (auth.uid() = user_id);

-- Create RLS policies for roadmap_tasks
CREATE POLICY "Users can view tasks for their roadmaps" 
ON public.roadmap_tasks FOR SELECT 
USING (EXISTS (
  SELECT 1 FROM public.skill_roadmaps 
  WHERE id = roadmap_tasks.roadmap_id AND user_id = auth.uid()
));

CREATE POLICY "Users can create tasks for their roadmaps" 
ON public.roadmap_tasks FOR INSERT 
WITH CHECK (EXISTS (
  SELECT 1 FROM public.skill_roadmaps 
  WHERE id = roadmap_tasks.roadmap_id AND user_id = auth.uid()
));

CREATE POLICY "Users can update tasks for their roadmaps" 
ON public.roadmap_tasks FOR UPDATE 
USING (EXISTS (
  SELECT 1 FROM public.skill_roadmaps 
  WHERE id = roadmap_tasks.roadmap_id AND user_id = auth.uid()
));

CREATE POLICY "Users can delete tasks for their roadmaps" 
ON public.roadmap_tasks FOR DELETE 
USING (EXISTS (
  SELECT 1 FROM public.skill_roadmaps 
  WHERE id = roadmap_tasks.roadmap_id AND user_id = auth.uid()
));

-- Create RLS policies for chat_conversations
CREATE POLICY "Users can view their own conversations" 
ON public.chat_conversations FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own conversations" 
ON public.chat_conversations FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own conversations" 
ON public.chat_conversations FOR UPDATE 
USING (auth.uid() = user_id);

-- Create RLS policies for chat_messages
CREATE POLICY "Users can view messages in their conversations" 
ON public.chat_messages FOR SELECT 
USING (EXISTS (
  SELECT 1 FROM public.chat_conversations 
  WHERE id = chat_messages.conversation_id AND user_id = auth.uid()
));

CREATE POLICY "Users can create messages in their conversations" 
ON public.chat_messages FOR INSERT 
WITH CHECK (EXISTS (
  SELECT 1 FROM public.chat_conversations 
  WHERE id = chat_messages.conversation_id AND user_id = auth.uid()
));

-- Create RLS policies for learning_resources
CREATE POLICY "Users can view all learning resources" 
ON public.learning_resources FOR SELECT 
USING (true);

CREATE POLICY "Users can create their own resources" 
ON public.learning_resources FOR INSERT 
WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update their own resources" 
ON public.learning_resources FOR UPDATE 
USING (auth.uid() = user_id);

-- Create RLS policies for user_progress
CREATE POLICY "Users can view their own progress" 
ON public.user_progress FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own progress" 
ON public.user_progress FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for user_achievements
CREATE POLICY "Users can view their own achievements" 
ON public.user_achievements FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own achievements" 
ON public.user_achievements FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Create RLS policies for community_posts
CREATE POLICY "Anyone can view community posts" 
ON public.community_posts FOR SELECT 
USING (true);

CREATE POLICY "Users can create community posts" 
ON public.community_posts FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own posts" 
ON public.community_posts FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own posts" 
ON public.community_posts FOR DELETE 
USING (auth.uid() = user_id);

-- Create RLS policies for community_replies
CREATE POLICY "Anyone can view community replies" 
ON public.community_replies FOR SELECT 
USING (true);

CREATE POLICY "Users can create community replies" 
ON public.community_replies FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own replies" 
ON public.community_replies FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own replies" 
ON public.community_replies FOR DELETE 
USING (auth.uid() = user_id);

-- Create RLS policies for market_insights
CREATE POLICY "Anyone can view market insights" 
ON public.market_insights FOR SELECT 
USING (true);

-- Create triggers for updated_at timestamps
CREATE TRIGGER update_career_recommendations_updated_at
BEFORE UPDATE ON public.career_recommendations
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_skill_roadmaps_updated_at
BEFORE UPDATE ON public.skill_roadmaps
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_roadmap_tasks_updated_at
BEFORE UPDATE ON public.roadmap_tasks
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_chat_conversations_updated_at
BEFORE UPDATE ON public.chat_conversations
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_learning_resources_updated_at
BEFORE UPDATE ON public.learning_resources
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_community_posts_updated_at
BEFORE UPDATE ON public.community_posts
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_community_replies_updated_at
BEFORE UPDATE ON public.community_replies
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert some mock data for testing

-- Market Insights
INSERT INTO public.market_insights (role_title, location, experience_level, salary_min, salary_max, job_demand_score, growth_projection, skills_in_demand, data_source) VALUES
('Frontend Developer', 'Remote', 'Entry Level', 60000, 85000, 95, 15.5, '{"React", "JavaScript", "TypeScript", "CSS"}', 'Mock Data'),
('Backend Developer', 'Remote', 'Entry Level', 65000, 90000, 88, 12.3, '{"Node.js", "Python", "PostgreSQL", "API Development"}', 'Mock Data'),
('Data Analyst', 'Remote', 'Entry Level', 55000, 75000, 78, 18.7, '{"SQL", "Python", "Excel", "Data Visualization"}', 'Mock Data'),
('UX Designer', 'Remote', 'Entry Level', 50000, 70000, 72, 10.2, '{"Figma", "User Research", "Prototyping", "Design Systems"}', 'Mock Data'),
('DevOps Engineer', 'Remote', 'Mid Level', 80000, 120000, 85, 20.1, '{"AWS", "Docker", "Kubernetes", "CI/CD"}', 'Mock Data'),
('Product Manager', 'Remote', 'Mid Level', 90000, 130000, 70, 8.5, '{"Product Strategy", "Analytics", "User Research", "Agile"}', 'Mock Data');

-- Curated Learning Resources
INSERT INTO public.learning_resources (title, description, url, resource_type, difficulty_level, tags, is_curated) VALUES
('React Official Tutorial', 'Learn React from the official documentation with hands-on examples', 'https://react.dev/learn', 'tutorial', 'beginner', '{"React", "JavaScript", "Frontend"}', true),
('freeCodeCamp JavaScript Course', 'Comprehensive JavaScript course covering fundamentals to advanced topics', 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', 'course', 'beginner', '{"JavaScript", "Programming", "Web Development"}', true),
('Python for Everybody Specialization', 'University of Michigan''s popular Python course on Coursera', 'https://www.coursera.org/specializations/python', 'course', 'beginner', '{"Python", "Programming", "Data Science"}', true),
('CS50x Introduction to Computer Science', 'Harvard''s introduction to computer science and programming', 'https://cs50.harvard.edu/x/', 'course', 'beginner', '{"Computer Science", "Programming", "Algorithms"}', true),
('The Odin Project', 'Full-stack web development curriculum', 'https://www.theodinproject.com/', 'course', 'intermediate', '{"Web Development", "Full Stack", "JavaScript"}', true),
('Kaggle Learn', 'Free micro-courses in data science and machine learning', 'https://www.kaggle.com/learn', 'course', 'intermediate', '{"Data Science", "Machine Learning", "Python"}', true);