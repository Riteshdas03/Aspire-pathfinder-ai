import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import CareerAdvisor from "./pages/CareerAdvisor";
import SkillRoadmaps from "./pages/SkillRoadmaps";
import MarketInsights from "./pages/MarketInsights";
import ChatAssistant from "./pages/ChatAssistant";
import LearningResources from "./pages/LearningResources";
import ProgressTracking from "./pages/ProgressTracking";
import Community from "./pages/Community";
import MentorNetwork from "./pages/MentorNetwork";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/career-advisor" element={
              <ProtectedRoute>
                <CareerAdvisor />
              </ProtectedRoute>
            } />
            <Route path="/skill-roadmaps" element={
              <ProtectedRoute>
                <SkillRoadmaps />
              </ProtectedRoute>
            } />
            <Route path="/market-insights" element={
              <ProtectedRoute>
                <MarketInsights />
              </ProtectedRoute>
            } />
            <Route path="/chat-assistant" element={
              <ProtectedRoute>
                <ChatAssistant />
              </ProtectedRoute>
            } />
            <Route path="/learning-resources" element={
              <ProtectedRoute>
                <LearningResources />
              </ProtectedRoute>
            } />
            <Route path="/progress-tracking" element={
              <ProtectedRoute>
                <ProgressTracking />
              </ProtectedRoute>
            } />
            <Route path="/community" element={
              <ProtectedRoute>
                <Community />
              </ProtectedRoute>
            } />
            <Route path="/mentor-network" element={
              <ProtectedRoute>
                <MentorNetwork />
              </ProtectedRoute>
            } />
            <Route path="/analytics-dashboard" element={
              <ProtectedRoute>
                <AnalyticsDashboard />
              </ProtectedRoute>
            } />
            <Route path="/student-dashboard" element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            } />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
