
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CtaSection: React.FC = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-gradient-to-r from-brand-blue via-brand-teal to-brand-purple rounded-2xl p-10 text-white overflow-hidden relative">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-white rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-white rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full"></div>
          </div>
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Your Personalized Learning Journey Today
            </h2>
            <p className="text-lg md:text-xl opacity-90 mb-8">
              Join thousands of learners who have found their perfect courses with our AI-powered platform.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" className="bg-white text-brand-blue hover:bg-gray-100 w-full sm:w-auto">
                  Create Free Account
                  <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
              <Link to="/assessment">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                  Take Skill Assessment
                </Button>
              </Link>
            </div>
            
            <p className="mt-6 text-sm opacity-80">
              No credit card required. Start for free and upgrade anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
