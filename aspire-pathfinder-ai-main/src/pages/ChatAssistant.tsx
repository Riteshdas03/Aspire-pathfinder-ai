import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useSearchParams } from 'react-router-dom';
import { 
  MessageSquare, 
  Send, 
  Trash2, 
  Plus, 
  Bot,
  User,
  Loader2
} from 'lucide-react';
import Breadcrumbs from '@/components/shared/Breadcrumbs';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

interface ChatConversation {
  id: string;
  title: string;
  context_type: string;
  context_id?: string;
  last_message_at: string;
  messages?: ChatMessage[];
}

const ChatAssistant = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<ChatConversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingConversations, setLoadingConversations] = useState(true);

  // Context awareness
  const stepId = searchParams.get('stepId');
  const roadmapId = searchParams.get('roadmap');

  useEffect(() => {
    loadConversations();
  }, [user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversations = async () => {
    if (!user) return;

    try {
      // For now, use mock data
      const mockConversations: ChatConversation[] = [
        {
          id: 'conv-1',
          title: 'Career Planning Discussion',
          context_type: 'general',
          last_message_at: new Date().toISOString(),
          messages: [
            {
              id: 'msg-1',
              role: 'assistant',
              content: 'Hello! I\'m your AI career assistant. I can help you with career planning, skill development, roadmap questions, and learning resources. What would you like to discuss today?',
              created_at: new Date().toISOString()
            }
          ]
        }
      ];

      setConversations(mockConversations);
      if (mockConversations.length > 0) {
        setActiveConversation(mockConversations[0]);
        setMessages(mockConversations[0].messages || []);
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
      toast({
        title: "Error",
        description: "Failed to load conversations. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoadingConversations(false);
    }
  };

  const createNewConversation = async () => {
    if (!user) return;

    const newConv: ChatConversation = {
      id: `conv-${Date.now()}`,
      title: 'New Conversation',
      context_type: stepId ? 'roadmap' : roadmapId ? 'roadmap' : 'general',
      context_id: stepId || roadmapId || undefined,
      last_message_at: new Date().toISOString(),
      messages: [
        {
          id: `msg-${Date.now()}`,
          role: 'assistant',
          content: getContextualGreeting(),
          created_at: new Date().toISOString()
        }
      ]
    };

    setConversations(prev => [newConv, ...prev]);
    setActiveConversation(newConv);
    setMessages(newConv.messages || []);

    toast({
      title: "New Conversation",
      description: "Started a new conversation with your AI assistant.",
    });
  };

  const getContextualGreeting = () => {
    if (stepId) {
      return 'Hi! I see you have a question about a specific learning step. I can help you understand the concepts, find additional resources, or clarify any doubts you might have. What would you like to know?';
    }
    if (roadmapId) {
      return 'Hello! I can help you with questions about your learning roadmap, suggest study strategies, or help you overcome any challenges you\'re facing. How can I assist you today?';
    }
    return 'Hello! I\'m your AI career assistant. I can help you with career planning, skill development, roadmap questions, and learning resources. What would you like to discuss today?';
  };

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Context-aware responses
    if (lowerMessage.includes('roadmap') || lowerMessage.includes('learning path')) {
      return 'Based on your learning goals, I recommend breaking down your roadmap into smaller, manageable tasks. Focus on building foundational skills first, then gradually move to more advanced concepts. Would you like me to suggest specific resources for any particular skill?';
    }
    
    if (lowerMessage.includes('career') || lowerMessage.includes('job')) {
      return 'Career development is a journey that requires continuous learning and adaptation. Consider your current skills, interests, and market demand when planning your next steps. Have you taken our career assessment to get personalized recommendations?';
    }
    
    if (lowerMessage.includes('skill') || lowerMessage.includes('learn')) {
      return 'Learning new skills effectively requires a structured approach. I suggest starting with the fundamentals, practicing regularly, and building projects to apply what you learn. What specific skill are you looking to develop?';
    }
    
    if (lowerMessage.includes('market') || lowerMessage.includes('salary') || lowerMessage.includes('demand')) {
      return 'Market trends show strong demand for tech skills, especially in areas like cloud computing, AI/ML, and full-stack development. Salaries vary by location and experience level. Check our Market Insights section for the latest data on specific roles.';
    }
    
    if (lowerMessage.includes('resource') || lowerMessage.includes('course')) {
      return 'There are many excellent learning resources available. I recommend starting with our curated learning resources, which include courses from top platforms like freeCodeCamp, Coursera, and others. Would you like recommendations for a specific topic?';
    }
    
    // General responses
    const generalResponses = [
      'That\'s an interesting question! Based on current industry trends, I\'d suggest focusing on building both technical and soft skills. Technical skills get you the interview, but soft skills help you succeed in the role.',
      'I understand your concern. Many professionals face similar challenges in their career journey. The key is to stay consistent with your learning and seek opportunities to apply new skills in real projects.',
      'Great question! The tech industry is constantly evolving, so it\'s important to stay updated with the latest trends and technologies. Consider following industry leaders and joining professional communities.',
      'I can help you think through this systematically. Let\'s break down your goals into smaller, actionable steps that you can work on consistently.'
    ];
    
    return generalResponses[Math.floor(Math.random() * generalResponses.length)];
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeConversation || loading) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: 'user',
      content: newMessage,
      created_at: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setLoading(true);

    try {
      // Simulate AI thinking time
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

      const aiResponse: ChatMessage = {
        id: `msg-${Date.now()}-ai`,
        role: 'assistant',
        content: generateAIResponse(newMessage),
        created_at: new Date().toISOString()
      };

      setMessages(prev => [...prev, aiResponse]);

      // Update conversation's last message time
      setConversations(prev => prev.map(conv => 
        conv.id === activeConversation.id 
          ? { ...conv, last_message_at: new Date().toISOString() }
          : conv
      ));

    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteConversation = async (convId: string) => {
    setConversations(prev => prev.filter(conv => conv.id !== convId));
    
    if (activeConversation?.id === convId) {
      const remaining = conversations.filter(conv => conv.id !== convId);
      if (remaining.length > 0) {
        setActiveConversation(remaining[0]);
        setMessages(remaining[0].messages || []);
      } else {
        setActiveConversation(null);
        setMessages([]);
      }
    }

    toast({
      title: "Conversation Deleted",
      description: "The conversation has been removed.",
    });
  };

  const selectConversation = (conversation: ChatConversation) => {
    setActiveConversation(conversation);
    setMessages(conversation.messages || []);
  };

  if (loadingConversations) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <MessageSquare className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading your conversations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Breadcrumbs />
      
      <main className="container py-8">
        <div className="grid lg:grid-cols-4 gap-6 h-[calc(100vh-200px)]">
          {/* Conversations Sidebar */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Conversations
                  </CardTitle>
                  <Button size="sm" onClick={createNewConversation}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-2">
                <div className="space-y-2 max-h-[calc(100vh-350px)] overflow-y-auto">
                  {conversations.map((conv) => (
                    <div
                      key={conv.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-muted/50 ${
                        activeConversation?.id === conv.id ? 'bg-primary/10 border border-primary/20' : ''
                      }`}
                      onClick={() => selectConversation(conv)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{conv.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(conv.last_message_at).toLocaleDateString()}
                          </p>
                          {conv.context_type !== 'general' && (
                            <Badge variant="secondary" className="text-xs mt-1">
                              {conv.context_type}
                            </Badge>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteConversation(conv.id);
                          }}
                          className="h-6 w-6 p-0"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-3">
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  AI Chat Assistant
                  {activeConversation?.context_type !== 'general' && (
                    <Badge variant="outline">
                      Context: {activeConversation?.context_type}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col p-0">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.role === 'assistant' && (
                        <div className="h-8 w-8 rounded-full bg-gradient-hero flex items-center justify-center flex-shrink-0">
                          <Bot className="h-4 w-4 text-white" />
                        </div>
                      )}
                      
                      <div
                        className={`max-w-xs lg:max-w-md p-3 rounded-lg ${
                          message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {new Date(message.created_at).toLocaleTimeString()}
                        </p>
                      </div>
                      
                      {message.role === 'user' && (
                        <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                          <User className="h-4 w-4 text-secondary-foreground" />
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {loading && (
                    <div className="flex gap-3 justify-start">
                      <div className="h-8 w-8 rounded-full bg-gradient-hero flex items-center justify-center flex-shrink-0">
                        <Bot className="h-4 w-4 text-white" />
                      </div>
                      <div className="bg-muted p-3 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <p className="text-sm text-muted-foreground">AI is thinking...</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="border-t p-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      disabled={loading}
                      className="flex-1"
                    />
                    <Button 
                      onClick={sendMessage} 
                      disabled={!newMessage.trim() || loading}
                      className="bg-gradient-hero"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Empty State */}
        {conversations.length === 0 && (
          <div className="text-center py-12">
            <MessageSquare className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Start Your First Conversation</h3>
            <p className="text-muted-foreground mb-4">
              Ask me anything about your career, skills development, or learning roadmaps.
            </p>
            <Button onClick={createNewConversation} className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Start Chatting
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default ChatAssistant;