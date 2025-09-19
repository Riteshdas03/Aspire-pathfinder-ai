import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  TrendingUp, 
  DollarSign, 
  MapPin, 
  Users, 
  Filter,
  BarChart3,
  ExternalLink
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import Breadcrumbs from '@/components/shared/Breadcrumbs';

interface MarketInsight {
  id: string;
  role_title: string;
  location: string;
  experience_level: string;
  salary_min: number;
  salary_max: number;
  job_demand_score: number;
  growth_projection: number;
  skills_in_demand: string[];
  data_source: string;
}

const MarketInsights = () => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [insights, setInsights] = useState<MarketInsight[]>([]);
  const [filteredInsights, setFilteredInsights] = useState<MarketInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    role: searchParams.get('role') || '',
    location: '',
    experience: ''
  });

  useEffect(() => {
    loadMarketInsights();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [insights, filters]);

  const loadMarketInsights = async () => {
    try {
      const { data, error } = await supabase
        .from('market_insights')
        .select('*')
        .order('job_demand_score', { ascending: false });

      if (error) throw error;
      setInsights(data || []);
    } catch (error) {
      console.error('Error loading market insights:', error);
      toast({
        title: "Error",
        description: "Failed to load market insights. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = insights;

    if (filters.role) {
      filtered = filtered.filter(insight => 
        insight.role_title.toLowerCase().includes(filters.role.toLowerCase())
      );
    }

    if (filters.location) {
      filtered = filtered.filter(insight => 
        insight.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.experience) {
      filtered = filtered.filter(insight => 
        insight.experience_level.toLowerCase() === filters.experience.toLowerCase()
      );
    }

    setFilteredInsights(filtered);
  };

  const salaryData = filteredInsights.map(insight => ({
    role: insight.role_title.split(' ').slice(0, 2).join(' '),
    min: insight.salary_min,
    max: insight.salary_max,
    avg: Math.round((insight.salary_min + insight.salary_max) / 2)
  }));

  const demandData = filteredInsights.map(insight => ({
    role: insight.role_title.split(' ').slice(0, 2).join(' '),
    demand: insight.job_demand_score,
    growth: insight.growth_projection
  }));

  const experienceLevelData = [
    { name: 'Entry Level', value: filteredInsights.filter(i => i.experience_level === 'Entry Level').length },
    { name: 'Mid Level', value: filteredInsights.filter(i => i.experience_level === 'Mid Level').length },
    { name: 'Senior Level', value: filteredInsights.filter(i => i.experience_level === 'Senior Level').length }
  ].filter(item => item.value > 0);

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))'];

  const getDemandColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-800';
    if (score >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const getGrowthColor = (growth: number) => {
    if (growth >= 15) return 'text-green-600';
    if (growth >= 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p>Loading market insights...</p>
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
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <TrendingUp className="h-8 w-8 text-primary animate-pulse-slow" />
              <h1 className="text-3xl font-bold text-gradient-primary">Market Insights</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay updated with real-time job market trends, salary data, and demand forecasts for different career paths.
            </p>
          </div>

          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filter Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <Input
                  placeholder="Search by role..."
                  value={filters.role}
                  onChange={(e) => setFilters(prev => ({ ...prev, role: e.target.value }))}
                />
                <Input
                  placeholder="Location..."
                  value={filters.location}
                  onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                />
                  <Select 
                    value={filters.experience} 
                    onValueChange={(value) => setFilters(prev => ({ ...prev, experience: value === "all" ? "" : value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All levels</SelectItem>
                      <SelectItem value="entry level">Entry Level</SelectItem>
                      <SelectItem value="mid level">Mid Level</SelectItem>
                      <SelectItem value="senior level">Senior Level</SelectItem>
                    </SelectContent>
                  </Select>
              </div>
            </CardContent>
          </Card>

          {/* Charts */}
          {filteredInsights.length > 0 && (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Salary Comparison Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-green-600" />
                    Salary Ranges by Role
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={salaryData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="role" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                      <Bar dataKey="min" fill="hsl(var(--secondary))" name="Min" />
                      <Bar dataKey="max" fill="hsl(var(--primary))" name="Max" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Job Demand Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    Job Demand & Growth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={demandData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="role" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Bar yAxisId="left" dataKey="demand" fill="hsl(var(--primary))" name="Demand Score" />
                      <Line yAxisId="right" type="monotone" dataKey="growth" stroke="hsl(var(--accent))" name="Growth %" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Experience Level Distribution */}
              {experienceLevelData.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-600" />
                      Experience Level Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={experienceLevelData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {experienceLevelData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              )}
            </div>
          )}

          {/* Insights List */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Market Data</h2>
            <div className="grid gap-4">
              {filteredInsights.map((insight) => (
                <Card key={insight.id} className="hover-glow-primary transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{insight.role_title}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {insight.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {insight.experience_level}
                          </div>
                        </div>
                      </div>
                      <Badge className={getDemandColor(insight.job_demand_score)}>
                        {insight.job_demand_score}/100 Demand
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-6">
                      <div className="text-center p-4 bg-muted/30 rounded-lg">
                        <DollarSign className="h-6 w-6 mx-auto mb-2 text-green-600" />
                        <p className="text-sm font-medium mb-1">Salary Range</p>
                        <p className="text-lg font-bold">
                          ${insight.salary_min.toLocaleString()} - ${insight.salary_max.toLocaleString()}
                        </p>
                      </div>
                      
                      <div className="text-center p-4 bg-muted/30 rounded-lg">
                        <TrendingUp className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                        <p className="text-sm font-medium mb-1">Job Demand</p>
                        <p className="text-lg font-bold">{insight.job_demand_score}/100</p>
                      </div>
                      
                      <div className="text-center p-4 bg-muted/30 rounded-lg">
                        <BarChart3 className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                        <p className="text-sm font-medium mb-1">Growth Projection</p>
                        <p className={`text-lg font-bold ${getGrowthColor(insight.growth_projection)}`}>
                          +{insight.growth_projection}%
                        </p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-medium text-sm mb-2">In-Demand Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {insight.skills_in_demand.map((skill, index) => (
                          <Badge key={index} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button asChild size="sm">
                        <Link to={`/career-advisor?role=${encodeURIComponent(insight.role_title)}`}>
                          Explore in Career Advisor
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link to="/skill-roadmaps">
                          Find Learning Path
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {filteredInsights.length === 0 && (
            <div className="text-center py-12">
              <TrendingUp className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No insights found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your filters to see more market data.
              </p>
              <Button onClick={() => setFilters({ role: '', location: '', experience: '' })}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MarketInsights;