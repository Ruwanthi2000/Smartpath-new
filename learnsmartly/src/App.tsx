import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { AuthProvider } from '@/contexts/AuthContext';
import PrivateRoute from '@/components/PrivateRoute';
import Chatbot from '@/components/Chatbot';

// Lazy load components
const Index = React.lazy(() => import('@/pages/Index'));
const Courses = React.lazy(() => import('@/pages/Courses'));
const LearningPaths = React.lazy(() => import('@/pages/LearningPaths'));
const SignUp = React.lazy(() => import('@/pages/SignUp'));
const Login = React.lazy(() => import('@/pages/Login'));
const Dashboard = React.lazy(() => import('@/pages/Dashboard'));
const Profile = React.lazy(() => import('@/pages/Profile'));
const Assessment = React.lazy(() => import('@/pages/Assessment'));
const HowItWorks = React.lazy(() => import('@/pages/HowItWorks'));
const About = React.lazy(() => import('@/pages/About'));
const Contact = React.lazy(() => import('@/pages/Contact'));
const Careers = React.lazy(() => import('@/pages/Careers'));
const Terms = React.lazy(() => import('@/pages/Terms'));
const Privacy = React.lazy(() => import('@/pages/Privacy'));
const Preferences = React.lazy(() => import('@/pages/Preferences'));
const ExternalCourses = React.lazy(() => import('@/components/ExternalCourses'));
const ProtectedRoute = React.lazy(() => import('@/components/ProtectedRoute'));
const SkillAssessmentPage = React.lazy(() => import('@/pages/SkillAssessmentPage'));

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense fallback={
              <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading your personalized learning experience...</p>
                </div>
              </div>
            }>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Index />} />
                {/* Protected Routes - Require Authentication */}
                <Route path="/courses" element={
                  <ProtectedRoute>
                    <Courses />
                  </ProtectedRoute>
                } />
                <Route path="/external-courses" element={
                  <ProtectedRoute>
                    <ExternalCourses />
                  </ProtectedRoute>
                } />
                <Route path="/learning-paths" element={<LearningPaths />} />
                <Route path="/signup" element={<SignUp />} />
                <Route path="/login" element={<Login />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />

                {/* Private Routes */}
                <Route path="/dashboard" element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                } />
                <Route path="/profile" element={
                  <PrivateRoute>
                    <Profile />
                  </PrivateRoute>
                } />
                <Route path="/preferences" element={
                  <PrivateRoute>
                    <Preferences />
                  </PrivateRoute>
                } />
                <Route path="/assessment" element={
                  <PrivateRoute>
                    <Assessment />
                  </PrivateRoute>
                } />
                <Route path="/skill-assessment" element={
                  <ProtectedRoute>
                    <SkillAssessmentPage />
                  </ProtectedRoute>
                } />

                {/* Catch all route */}
                <Route path="*" element={<Index />} />
              </Routes>
              
              {/* AI Chatbot - Available on all pages */}
              <Chatbot />
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
