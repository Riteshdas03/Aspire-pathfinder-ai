import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Search, Star, Calendar, MessageCircle, Video, Filter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

interface Mentor {
  id: string;
  name: string;
  expertise: string[];
  bio: string;
  experience_years: number;
  availability: boolean;
  domain: string;
  profile_image_url?: string;
  rating: number;
  total_mentees: number;
}

interface MentorshipRequest {
  id: string;
  mentor_id: string;
  status: string;
  message: string;
  scheduled_at?: string;
  created_at: string;
}

const MentorNetwork = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [requests, setRequests] = useState<MentorshipRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [requestMessage, setRequestMessage] = useState('');
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);

  const domains = ['AI', 'Web Development', 'Data Science', 'Mobile Development', 'DevOps', 'Product Management'];

  useEffect(() => {
    loadMentorsAndRequests();
  }, [user]);

  const loadMentorsAndRequests = async () => {
    try {
      // Load mentors
      const { data: mentorsData, error: mentorsError } = await supabase
        .from('mentors')
        .select('*')
        .order('rating', { ascending: false });

      if (mentorsError) {
        console.error('Error loading mentors:', mentorsError);
        // Use mock data if database fails
        setMentors(getMockMentors());
      } else if (mentorsData && mentorsData.length > 0) {
        setMentors(mentorsData);
      } else {
        // Seed mock data if none exists
        await seedMockMentors();
        setMentors(getMockMentors());
      }

      // Load user's requests if authenticated
      if (user) {
        const { data: requestsData, error: requestsError } = await supabase
          .from('mentorship_requests')
          .select('*')
          .eq('user_id', user.id);

        if (requestsError) {
          console.error('Error loading requests:', requestsError);
        } else {
          setRequests(requestsData || []);
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setMentors(getMockMentors());
      toast({
        title: "Using Demo Data",
        description: "Connected to demo mentors. Sign in to access full features.",
      });
    } finally {
      setLoading(false);
    }
  };

  const getMockMentors = (): Mentor[] => [
    {
      id: '1',
      name: 'Sarah Chen',
      expertise: ['Machine Learning', 'Python', 'TensorFlow'],
      bio: 'Senior AI Engineer at Google with 8+ years in ML and deep learning.',
      experience_years: 8,
      availability: true,
      domain: 'AI',
      rating: 4.9,
      total_mentees: 45
    },
    {
      id: '2',
      name: 'Marcus Johnson',
      expertise: ['React', 'Node.js', 'AWS'],
      bio: 'Full-stack developer and tech lead with expertise in modern web technologies.',
      experience_years: 6,
      availability: true,
      domain: 'Web Development',
      rating: 4.8,
      total_mentees: 32
    },
    {
      id: '3',
      name: 'Dr. Priya Patel',
      expertise: ['Data Analytics', 'R', 'Statistical Modeling'],
      bio: 'Data Science Manager at Netflix, PhD in Statistics from Stanford.',
      experience_years: 10,
      availability: true,
      domain: 'Data Science',
      rating: 4.9,
      total_mentees: 28
    },
    {
      id: '4',
      name: 'Alex Rivera',
      expertise: ['React Native', 'Swift', 'Kotlin'],
      bio: 'Mobile app developer with 20+ published apps and startup experience.',
      experience_years: 7,
      availability: false,
      domain: 'Mobile Development',
      rating: 4.7,
      total_mentees: 38
    }
  ];

  const seedMockMentors = async () => {
    const mockMentors = getMockMentors().map(mentor => ({
      ...mentor,
      id: undefined // Let database generate ID
    }));

    try {
      await supabase.from('mentors').insert(mockMentors);
    } catch (error) {
      console.error('Error seeding mentors:', error);
    }
  };

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.expertise.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDomain = !selectedDomain || selectedDomain === 'all' || mentor.domain === selectedDomain;
    return matchesSearch && matchesDomain;
  });

  const handleRequestMentorship = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to request mentorship.",
        variant: "destructive"
      });
      return;
    }

    if (!selectedMentor || !requestMessage.trim()) {
      toast({
        title: "Missing Information",
        description: "Please provide a message for your mentorship request.",
        variant: "destructive"
      });
      return;
    }

    try {
      const { error } = await supabase
        .from('mentorship_requests')
        .insert({
          user_id: user.id,
          mentor_id: selectedMentor.id,
          message: requestMessage,
          status: 'pending'
        });

      if (error) throw error;

      setRequestDialogOpen(false);
      setRequestMessage('');
      setSelectedMentor(null);
      loadMentorsAndRequests();

      toast({
        title: "Request Sent!",
        description: `Your mentorship request has been sent to ${selectedMentor.name}.`,
      });
    } catch (error) {
      console.error('Error sending request:', error);
      toast({
        title: "Error",
        description: "Failed to send mentorship request. Please try again.",
        variant: "destructive"
      });
    }
  };

  const hasRequestedMentor = (mentorId: string) => {
    return requests.some(req => req.mentor_id === mentorId && req.status === 'pending');
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (loading) {
    return (
      <div className="container py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading mentors...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Mentor Network</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Connect with industry experts and experienced professionals who can guide your career journey
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search mentors by name or expertise..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedDomain} onValueChange={(value) => setSelectedDomain(value === "all" ? "" : value)}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by domain" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Domains</SelectItem>
                {domains.map(domain => (
                  <SelectItem key={domain} value={domain}>{domain}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Mentors Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMentors.map((mentor) => (
          <Card key={mentor.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center space-y-4">
              <Avatar className="w-20 h-20 mx-auto">
                <AvatarImage src={mentor.profile_image_url} />
                <AvatarFallback className="text-lg font-semibold">
                  {getInitials(mentor.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">{mentor.name}</CardTitle>
                <div className="flex items-center justify-center mt-2 gap-2">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm ml-1">{mentor.rating}</span>
                  </div>
                  <Badge variant="secondary">{mentor.domain}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground text-center">
                {mentor.bio}
              </p>
              
              <div className="space-y-2">
                <h4 className="font-medium text-sm">Expertise:</h4>
                <div className="flex flex-wrap gap-1">
                  {mentor.expertise.slice(0, 3).map((skill, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {mentor.expertise.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{mentor.expertise.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              <div className="text-center space-y-2">
                <div className="flex justify-center gap-4 text-sm text-muted-foreground">
                  <span>{mentor.experience_years} years exp</span>
                  <span>{mentor.total_mentees} mentees</span>
                </div>
                
                <div className="flex gap-2">
                  {mentor.availability && !hasRequestedMentor(mentor.id) ? (
                    <Dialog open={requestDialogOpen && selectedMentor?.id === mentor.id} onOpenChange={setRequestDialogOpen}>
                      <DialogTrigger asChild>
                        <Button 
                          size="sm" 
                          className="flex-1"
                          onClick={() => setSelectedMentor(mentor)}
                        >
                          Request Mentorship
                        </Button>
                      </DialogTrigger>
                    </Dialog>
                  ) : hasRequestedMentor(mentor.id) ? (
                    <Button size="sm" className="flex-1" disabled>
                      Request Sent
                    </Button>
                  ) : (
                    <Button size="sm" className="flex-1" disabled>
                      Unavailable
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    <MessageCircle className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Video className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMentors.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-medium">No mentors found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search criteria or filters
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Request Dialog */}
      <Dialog open={requestDialogOpen} onOpenChange={setRequestDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Request Mentorship</DialogTitle>
          </DialogHeader>
          {selectedMentor && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{getInitials(selectedMentor.name)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedMentor.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedMentor.domain}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Introduce yourself and explain why you'd like this mentorship..."
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  rows={4}
                />
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button variant="outline" onClick={() => setRequestDialogOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleRequestMentorship} className="flex-1">
                  Send Request
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MentorNetwork;