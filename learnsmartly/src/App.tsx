// src/App.tsx
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const Index      = lazy(() => import('./pages/Index.tsx'));
const Courses    = lazy(() => import('./pages/Courses.tsx'));
const SignUp     = lazy(() => import('./pages/SignUp.tsx'));
const Login      = lazy(() => import('./pages/Login.tsx'));
const HowItWorks = lazy(() => import('./pages/HowItWorks.tsx'));
const About      = lazy(() => import('./pages/About.tsx'));
const Assessment = lazy(() => import('./pages/Assessment.tsx'));
const NotFound   = lazy(() => import('./pages/NotFound.tsx'));

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<div>Loading...</div>}>
            <Routes>
              <Route path="/"            element={<Index />} />
              <Route path="/courses"     element={<Courses />} />
              <Route path="/signup"      element={<SignUp />} />
              <Route path="/login"       element={<Login />} />
              <Route path="/how-it-works"element={<HowItWorks />} />
              <Route path="/about"       element={<About />} />
              <Route path="/assessment"  element={<Assessment />} />
              <Route path="*"            element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
