
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import SkillAssessment from '@/components/SkillAssessment';
import { Brain, Target, BookOpen, TrendingUp } from 'lucide-react';

const Assessment = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleAssessmentComplete = async (results: Record<string, number>) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/recommendations/assessment/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ 
          skill_levels: results,
          timestamp: new Date().toISOString()
        }),
      });

      if (response.ok) {
        toast({
          title: "🎯 Assessment Complete!",
          description: "Your personalized learning path is being generated. Redirecting to dashboard...",
        });
        
        // Delay navigation to show success message
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        throw new Error('Failed to submit assessment');
      }
    } catch (error) {
      console.error('Assessment submission error:', error);
      toast({
        title: "Assessment Saved Locally",
        description: "We'll sync your results when connection is restored. Proceeding to dashboard...",
        variant: "default",
      });
      
      // Store locally and proceed
      localStorage.setItem('skillAssessment', JSON.stringify(results));
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center mb-4">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-full">
              <Brain className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Skill Assessment
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Help us understand your current skill level so we can recommend the perfect learning path for you.
          </p>
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-6 bg-white/60 rounded-lg backdrop-blur-sm">
            <Target className="h-8 w-8 text-blue-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Personalized Recommendations</h3>
            <p className="text-sm text-gray-600">Get courses tailored to your skill level</p>
          </div>
          <div className="text-center p-6 bg-white/60 rounded-lg backdrop-blur-sm">
            <BookOpen className="h-8 w-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Optimized Learning Path</h3>
            <p className="text-sm text-gray-600">Skip basics or fill knowledge gaps</p>
          </div>
          <div className="text-center p-6 bg-white/60 rounded-lg backdrop-blur-sm">
            <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Track Progress</h3>
            <p className="text-sm text-gray-600">Monitor your skill development over time</p>
          </div>
        </div>

        {/* Assessment Component */}
        <SkillAssessment onComplete={handleAssessmentComplete} />

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>This assessment takes about 2-3 minutes to complete.</p>
          <p>Your responses help us create a personalized learning experience just for you.</p>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
