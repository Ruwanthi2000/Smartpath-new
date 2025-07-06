
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, BarChart, Target, Zap } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 -z-10" />
      
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 right-0 h-1 hero-gradient" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-purple/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Find Your Perfect Learning Path with{' '}
            <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">
              AI
            </span>
          </h1>
          <p className="mt-6 text-xl text-gray-600">
            Our AI-powered platform analyzes your goals, skills, and learning style to
            recommend the perfect courses and create personalized learning paths just for you.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link to="/signup">
              <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 w-full sm:w-auto">
                Get Started
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
            <Link to="/how-it-works">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                How It Works
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 grid grid-cols-2 gap-6">
            <div className="flex items-start">
              <div className="bg-brand-blue/10 p-2 rounded-lg mr-3">
                <Target className="text-brand-blue h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Goal-based</h3>
                <p className="text-sm text-gray-600">Courses aligned with your career goals</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-brand-teal/10 p-2 rounded-lg mr-3">
                <BarChart className="text-brand-teal h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Skill Analysis</h3>
                <p className="text-sm text-gray-600">Personalized to your skill level</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-brand-purple/10 p-2 rounded-lg mr-3">
                <Zap className="text-brand-purple h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">AI-Powered</h3>
                <p className="text-sm text-gray-600">Smart recommendations</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-green-500/10 p-2 rounded-lg mr-3">
                <BookOpen className="text-green-500 h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium">Quality Content</h3>
                <p className="text-sm text-gray-600">Curated by experts</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="relative z-10 bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="AI Course Recommendations" 
              className="w-full h-auto"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <div className="text-white">
                <div className="flex items-center mb-2">
                  <div className="w-2 h-2 rounded-full bg-brand-teal animate-pulse mr-2"></div>
                  <span className="text-xs font-medium">AI analyzing your profile</span>
                </div>
                <h3 className="font-bold text-lg">Personalized for Sarah</h3>
                <p className="text-sm opacity-90">Data Science Learning Path</p>
              </div>
            </div>
          </div>
          
          {/* Floating card 1 */}
          <div className="absolute -top-6 -right-6 md:top-8 md:right-auto md:-left-16 bg-white rounded-lg shadow-lg p-4 max-w-[200px] animate-float">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-xs font-medium">98% Match</span>
            </div>
            <h4 className="font-medium text-sm">Data Analysis with Python</h4>
            <p className="text-xs text-gray-500">Recommended based on your goals</p>
          </div>
          
          {/* Floating card 2 */}
          <div className="absolute -bottom-6 -left-6 md:bottom-8 md:left-auto md:-right-16 bg-white rounded-lg shadow-lg p-4 max-w-[200px] animate-float" style={{ animationDelay: '1s' }}>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-brand-purple"></div>
              <span className="text-xs font-medium">Next Step</span>
            </div>
            <h4 className="font-medium text-sm">Machine Learning Fundamentals</h4>
            <p className="text-xs text-gray-500">Complete your learning path</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
