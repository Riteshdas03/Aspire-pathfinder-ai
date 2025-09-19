import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { 
  Users, 
  Plus, 
  MessageSquare, 
  ArrowUp, 
  ArrowDown,
  Send,
  Filter,
  Clock,
  User
} from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';

interface CommunityPost {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: string;
  upvotes: number;
  reply_count: number;
  created_at: string;
  user_name?: string;
  user_voted?: boolean;
}

interface CommunityReply {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  upvotes: number;
  created_at: string;
  user_name?: string;
  user_voted?: boolean;
}

const Community = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [replies, setReplies] = useState<CommunityReply[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showPostDialog, setShowPostDialog] = useState(false);
  const [newReply, setNewReply] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    sort: 'recent'
  });
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'general'
  });

  const categories = [
    'General Discussion',
    'Career Advice',
    'Skill Development',
    'Job Search',
    'Resources',
    'Show & Tell',
    'Q&A'
  ];

  const mockPosts: CommunityPost[] = [
    {
      id: '1',
      user_id: 'user1',
      title: 'Best way to transition from backend to full-stack?',
      content: 'I\'ve been working as a backend developer for 2 years and want to expand my skills to become a full-stack developer. What frontend technologies should I focus on first?',
      category: 'Career Advice',
      upvotes: 15,
      reply_count: 8,
      created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      user_name: 'Sarah Chen',
      user_voted: false
    },
    {
      id: '2',
      user_id: 'user2',
      title: 'Free resources for learning React',
      content: 'I\'ve compiled a list of the best free resources for learning React. Here are my top recommendations...',
      category: 'Resources',
      upvotes: 23,
      reply_count: 12,
      created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      user_name: 'Alex Johnson',
      user_voted: true
    },
    {
      id: '3',
      user_id: 'user3',
      title: 'How to negotiate salary for first tech job?',
      content: 'I\'m about to get my first offer in tech. Any tips on how to negotiate salary without seeming ungrateful?',
      category: 'Job Search',
      upvotes: 31,
      reply_count: 15,
      created_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
      user_name: 'Mike Davis',
      user_voted: false
    }
  ];

  const mockReplies: CommunityReply[] = [
    {
      id: 'reply1',
      post_id: '1',
      user_id: 'user4',
      content: 'I recommend starting with React or Vue.js. They have great learning curves and are widely used in the industry.',
      upvotes: 8,
      created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      user_name: 'Emily Rodriguez',
      user_voted: false
    },
    {
      id: 'reply2',
      post_id: '1',
      user_id: 'user5',
      content: 'Don\'t forget about TypeScript! It\'s becoming essential for larger applications.',
      upvotes: 5,
      created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      user_name: 'David Kim',
      user_voted: true
    }
  ];

  useEffect(() => {
    loadPosts();
  }, [filters]);

  const loadPosts = async () => {
    try {
      // For now, use mock data
      let filteredPosts = [...mockPosts];

      if (filters.category) {
        filteredPosts = filteredPosts.filter(post => post.category === filters.category);
      }

      if (filters.sort === 'popular') {
        filteredPosts.sort((a, b) => b.upvotes - a.upvotes);
      } else {
        filteredPosts.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      }

      setPosts(filteredPosts);
    } catch (error) {
      console.error('Error loading posts:', error);
      toast({
        title: "Error",
        description: "Failed to load community posts. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const loadReplies = async (postId: string) => {
    try {
      // For now, use mock data
      const postReplies = mockReplies.filter(reply => reply.post_id === postId);
      setReplies(postReplies);
    } catch (error) {
      console.error('Error loading replies:', error);
    }
  };

  const createPost = async () => {
    if (!user || !newPost.title.trim() || !newPost.content.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    try {
      const createdPost: CommunityPost = {
        id: `post-${Date.now()}`,
        user_id: user.id,
        title: newPost.title,
        content: newPost.content,
        category: newPost.category,
        upvotes: 0,
        reply_count: 0,
        created_at: new Date().toISOString(),
        user_name: user.user_metadata?.name || user.email?.split('@')[0] || 'User',
        user_voted: false
      };

      setPosts(prev => [createdPost, ...prev]);
      setShowCreateDialog(false);
      setNewPost({ title: '', content: '', category: 'general' });

      toast({
        title: "Post Created",
        description: "Your post has been shared with the community!",
      });
    } catch (error) {
      console.error('Error creating post:', error);
      toast({
        title: "Error",
        description: "Failed to create post. Please try again.",
        variant: "destructive"
      });
    }
  };

  const addReply = async () => {
    if (!user || !newReply.trim() || !selectedPost) return;

    try {
      const createdReply: CommunityReply = {
        id: `reply-${Date.now()}`,
        post_id: selectedPost.id,
        user_id: user.id,
        content: newReply,
        upvotes: 0,
        created_at: new Date().toISOString(),
        user_name: user.user_metadata?.name || user.email?.split('@')[0] || 'User',
        user_voted: false
      };

      setReplies(prev => [...prev, createdReply]);
      setPosts(prev => prev.map(post => 
        post.id === selectedPost.id 
          ? { ...post, reply_count: post.reply_count + 1 }
          : post
      ));
      setNewReply('');

      toast({
        title: "Reply Added",
        description: "Your reply has been posted!",
      });
    } catch (error) {
      console.error('Error adding reply:', error);
      toast({
        title: "Error",
        description: "Failed to add reply. Please try again.",
        variant: "destructive"
      });
    }
  };

  const toggleVote = (postId: string, isUpvote: boolean = true) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const wasVoted = post.user_voted;
        return {
          ...post,
          upvotes: wasVoted ? post.upvotes - 1 : post.upvotes + 1,
          user_voted: !wasVoted
        };
      }
      return post;
    }));
  };

  const openPost = (post: CommunityPost) => {
    setSelectedPost(post);
    loadReplies(post.id);
    setShowPostDialog(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Users className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading community posts...</p>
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
                <Users className="h-8 w-8 text-primary" />
                <h1 className="text-3xl font-bold text-gradient-primary">Community</h1>
              </div>
              <p className="text-muted-foreground">
                Connect with fellow learners, share experiences, and get support on your career journey.
              </p>
            </div>
            
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-hero hover-glow-primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Post
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Create New Post</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Title *</label>
                    <Input
                      placeholder="What's your question or topic?"
                      value={newPost.title}
                      onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <Select 
                      value={newPost.category} 
                      onValueChange={(value) => setNewPost(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category.toLowerCase().replace(' ', '-')}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Content *</label>
                    <Textarea
                      placeholder="Share your thoughts, question, or experience..."
                      value={newPost.content}
                      onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                      className="min-h-[100px]"
                    />
                  </div>
                  <Button onClick={createPost} className="w-full">
                    Create Post
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filter Posts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <Select 
                  value={filters.category} 
                  onValueChange={(value) => setFilters(prev => ({ ...prev, category: value === "all" ? "" : value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select 
                  value={filters.sort} 
                  onValueChange={(value) => setFilters(prev => ({ ...prev, sort: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Posts */}
          <div className="space-y-4">
            {posts.map((post) => (
              <Card key={post.id} className="hover-glow-primary transition-all cursor-pointer" onClick={() => openPost(post)}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    {/* Vote Section */}
                    <div className="flex flex-col items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVote(post.id, true);
                        }}
                      >
                        <ArrowUp className={`h-4 w-4 ${post.user_voted ? 'text-primary' : ''}`} />
                      </Button>
                      <span className="text-sm font-medium">{post.upvotes}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVote(post.id, false);
                        }}
                      >
                        <ArrowDown className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Post Content */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold hover:text-primary transition-colors">
                            {post.title}
                          </h3>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              {post.user_name}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {new Date(post.created_at).toLocaleDateString()}
                            </div>
                            <Badge variant="secondary">{post.category}</Badge>
                          </div>
                        </div>
                      </div>

                      <p className="text-muted-foreground line-clamp-2">{post.content}</p>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MessageSquare className="h-4 w-4" />
                          {post.reply_count} replies
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {posts.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No posts found</h3>
              <p className="text-muted-foreground mb-4">
                Be the first to start a discussion in this category.
              </p>
              <Button onClick={() => setShowCreateDialog(true)} className="bg-gradient-hero">
                <Plus className="h-4 w-4 mr-2" />
                Create First Post
              </Button>
            </div>
          )}
        </div>

        {/* Post Detail Dialog */}
        <Dialog open={showPostDialog} onOpenChange={setShowPostDialog}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            {selectedPost && (
              <div className="space-y-6">
                <DialogHeader>
                  <DialogTitle className="text-xl">{selectedPost.title}</DialogTitle>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span>{selectedPost.user_name}</span>
                    <span>•</span>
                    <span>{new Date(selectedPost.created_at).toLocaleDateString()}</span>
                    <Badge variant="secondary">{selectedPost.category}</Badge>
                  </div>
                </DialogHeader>

                <div className="prose prose-sm max-w-none">
                  <p>{selectedPost.content}</p>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-4">Replies ({replies.length})</h4>
                  
                  <div className="space-y-4 mb-6">
                    {replies.map((reply) => (
                      <div key={reply.id} className="bg-muted/30 p-4 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="font-medium">{reply.user_name}</span>
                            <span className="text-muted-foreground">
                              {new Date(reply.created_at).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm" className="h-6 px-2">
                              <ArrowUp className="h-3 w-3" />
                            </Button>
                            <span className="text-xs">{reply.upvotes}</span>
                          </div>
                        </div>
                        <p className="text-sm">{reply.content}</p>
                      </div>
                    ))}
                  </div>

                  {user && (
                    <div className="space-y-3">
                      <Textarea
                        placeholder="Write your reply..."
                        value={newReply}
                        onChange={(e) => setNewReply(e.target.value)}
                        className="min-h-[80px]"
                      />
                      <Button onClick={addReply} disabled={!newReply.trim()}>
                        <Send className="h-4 w-4 mr-2" />
                        Post Reply
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default Community;