
import React, { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { recommendationsAPI } from '@/services/api';

type Question = {
  id: number;
  text: string;
  options: {
    id: number;
    text: string;
  }[];
};

type UserResponse = {
  question: number;
  selected_option: number;
};

const Assessment = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userResponses, setUserResponses] = useState<UserResponse[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch assessment questions from the backend
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setIsLoading(true);
        const data = await recommendationsAPI.getAssessmentQuestions();
        setQuestions(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch assessment questions:', err);
        setError('Failed to load assessment questions. Please try again later.');
        toast({
          title: "Error",
          description: "Failed to load assessment questions. Please try again later.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const handleOptionSelect = (optionId: number) => {
    setSelectedOption(optionId);
  };

  const handleNext = () => {
    if (!selectedOption) {
      toast({
        title: "Please select an option",
        description: "You need to select an answer before continuing",
        variant: "destructive",
      });
      return;
    }

    const response: UserResponse = {
      question: questions[currentQuestionIndex].id,
      selected_option: selectedOption
    };

    setUserResponses([...userResponses, response]);
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    } else {
      handleSubmit([...userResponses, response]);
    }
  };

  const handleSubmit = async (responses: UserResponse[]) => {
    setIsSubmitting(true);
    
    try {
      // Send assessment responses to Django backend
      await recommendationsAPI.submitAssessmentResponses(responses);
      
      toast({
        title: "Assessment completed!",
        description: "We're generating your personalized course recommendations",
      });
      
      // Navigate to courses page to view recommendations
      navigate("/courses");
    } catch (error) {
      console.error('Failed to submit assessment:', error);
      toast({
        title: "An error occurred",
        description: "Failed to submit your assessment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <NavBar />
        <main className="flex-grow container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Skills & Interests Assessment</h1>
            <div className="flex justify-center items-center h-64">
              <p className="text-gray-500">Loading assessment questions...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || questions.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <NavBar />
        <main className="flex-grow container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Skills & Interests Assessment</h1>
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <p className="text-center text-red-500 mb-4">{error || "No questions available."}</p>
              <div className="flex justify-center">
                <Button onClick={() => window.location.reload()}>
                  Try Again
                </Button>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Skills & Interests Assessment</h1>
          
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="mb-6">
              <div className="flex justify-between mb-2 text-sm">
                <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
                <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}% complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-brand-blue to-brand-purple h-2 rounded-full" 
                  style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <h2 className="text-xl font-semibold mb-4">{currentQuestion.text}</h2>
            
            <div className="space-y-3 mb-6">
              {currentQuestion.options.map((option) => (
                <div 
                  key={option.id}
                  onClick={() => handleOptionSelect(option.id)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedOption === option.id 
                      ? 'border-brand-blue bg-blue-50 shadow-sm' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-5 h-5 rounded-full mr-3 flex items-center justify-center ${
                      selectedOption === option.id ? 'bg-brand-blue' : 'border border-gray-300'
                    }`}>
                      {selectedOption === option.id && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span>{option.text}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-end">
              <Button 
                onClick={handleNext} 
                disabled={!selectedOption || isSubmitting}
                className="px-6"
              >
                {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Submit'}
              </Button>
            </div>
          </div>
          
          <div className="text-center text-sm text-gray-500">
            <p>Your responses help us create personalized course recommendations tailored to your learning style and goals.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Assessment;
