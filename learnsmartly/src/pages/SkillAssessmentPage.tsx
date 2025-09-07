import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { 
  Brain, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Clock,
  Target,
  Zap,
  Award,
  BarChart3
} from 'lucide-react';

interface Question {
  id: string;
  category: string;
  question: string;
  type: 'multiple_choice' | 'scenario' | 'self_assessment';
  options?: string[];
  scenario?: string;
  skill: string;
}

interface AssessmentResult {
  [key: string]: number;
}

const SkillAssessmentPage: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);

  // Professional skill assessment questions
  const questions: Question[] = [
    // Programming Skills
    {
      id: 'prog_1',
      category: 'Programming Skills',
      skill: 'programming_skills',
      type: 'multiple_choice',
      question: 'How would you describe your experience with programming languages?',
      options: [
        'No experience - I have never written code',
        'Basic - I can write simple scripts and understand basic syntax',
        'Intermediate - I can build small applications and understand OOP concepts',
        'Advanced - I can architect complex systems and optimize performance',
        'Expert - I contribute to open source, mentor others, and design frameworks'
      ]
    },
    {
      id: 'prog_2',
      category: 'Programming Skills',
      skill: 'programming_skills',
      type: 'scenario',
      question: 'You need to build a web application that handles user authentication, data storage, and real-time updates. What approach would you take?',
      scenario: 'A startup wants you to develop their MVP with user login, database integration, and live notifications.',
      options: [
        'I would need significant guidance and tutorials to start',
        'I could build basic functionality with some research and help',
        'I can design the architecture and implement most features independently',
        'I can build it efficiently with best practices, testing, and scalability in mind',
        'I can lead a team to build it with microservices, CI/CD, and enterprise patterns'
      ]
    },
    
    // Data Analysis
    {
      id: 'data_1',
      category: 'Data Analysis',
      skill: 'data_analysis',
      type: 'multiple_choice',
      question: 'What is your experience with data analysis and visualization?',
      options: [
        'No experience - I have never worked with data analysis tools',
        'Basic - I can create simple charts in Excel and understand basic statistics',
        'Intermediate - I can use Python/R for analysis and create meaningful visualizations',
        'Advanced - I can perform complex statistical analysis and build predictive models',
        'Expert - I can design data pipelines, advanced ML models, and lead data strategy'
      ]
    },
    
    // Web Development
    {
      id: 'web_1',
      category: 'Web Development',
      skill: 'web_development',
      type: 'scenario',
      question: 'A client wants a responsive e-commerce website with payment integration. How would you approach this project?',
      scenario: 'The website needs to work on all devices, handle payments securely, and manage inventory.',
      options: [
        'I would need to learn web development from scratch',
        'I could build a basic site using templates and simple tools',
        'I can develop a custom responsive site with modern frameworks',
        'I can build a full-stack solution with security, performance optimization',
        'I can architect an enterprise-grade platform with microservices and scalability'
      ]
    },
    
    // Mobile Development
    {
      id: 'mobile_1',
      category: 'Mobile Development',
      skill: 'mobile_development',
      type: 'multiple_choice',
      question: 'What is your experience with mobile app development?',
      options: [
        'No experience - I have never developed mobile apps',
        'Basic - I have created simple apps using app builders or basic tutorials',
        'Intermediate - I can develop native or cross-platform apps with standard features',
        'Advanced - I can build complex apps with native performance and advanced features',
        'Expert - I can architect mobile solutions, optimize performance, and publish to stores'
      ]
    },
    
    // Machine Learning
    {
      id: 'ml_1',
      category: 'Machine Learning',
      skill: 'machine_learning',
      type: 'scenario',
      question: 'Your company wants to implement a recommendation system for their e-commerce platform. What would be your approach?',
      scenario: 'They have user behavior data, product catalogs, and want to increase sales through personalized recommendations.',
      options: [
        'I would need to learn ML fundamentals first',
        'I could implement basic collaborative filtering with tutorials',
        'I can build a recommendation system using standard ML libraries',
        'I can design and optimize advanced recommendation algorithms',
        'I can build production-ready ML systems with A/B testing and continuous learning'
      ]
    },
    
    // Project Management
    {
      id: 'pm_1',
      category: 'Project Management',
      skill: 'project_management',
      type: 'multiple_choice',
      question: 'How would you describe your project management experience?',
      options: [
        'No experience - I have never managed projects or teams',
        'Basic - I can organize personal tasks and small team activities',
        'Intermediate - I can manage projects using frameworks like Agile or Scrum',
        'Advanced - I can lead complex projects, manage stakeholders, and deliver on time',
        'Expert - I can manage multiple projects, mentor PMs, and drive organizational change'
      ]
    },
    
    // Digital Marketing
    {
      id: 'marketing_1',
      category: 'Digital Marketing',
      skill: 'digital_marketing',
      type: 'scenario',
      question: 'A small business wants to increase their online presence and sales. What digital marketing strategy would you recommend?',
      scenario: 'They have a limited budget, local customer base, and want to compete with larger companies online.',
      options: [
        'I would need to learn digital marketing basics first',
        'I could set up basic social media and Google My Business',
        'I can create a comprehensive strategy with SEO, social media, and paid ads',
        'I can implement advanced campaigns with analytics, automation, and optimization',
        'I can design omnichannel strategies with attribution modeling and growth hacking'
      ]
    },
    
    // Business Analysis
    {
      id: 'ba_1',
      category: 'Business Analysis',
      skill: 'business_analysis',
      type: 'multiple_choice',
      question: 'What is your experience with business analysis and process improvement?',
      options: [
        'No experience - I have never analyzed business processes',
        'Basic - I can identify obvious problems and suggest simple solutions',
        'Intermediate - I can map processes, gather requirements, and propose improvements',
        'Advanced - I can conduct stakeholder analysis, create detailed specifications',
        'Expert - I can lead digital transformation and strategic business initiatives'
      ]
    },
    
    // Graphic Design
    {
      id: 'design_1',
      category: 'Graphic Design',
      skill: 'graphic_design',
      type: 'multiple_choice',
      question: 'How would you rate your graphic design and visual communication skills?',
      options: [
        'No experience - I have never used design tools or created graphics',
        'Basic - I can create simple graphics using basic tools or templates',
        'Intermediate - I can design professional materials using Adobe Creative Suite',
        'Advanced - I can create brand identities, complex layouts, and visual systems',
        'Expert - I can lead design teams, create design systems, and mentor designers'
      ]
    },
    
    // Video Editing
    {
      id: 'video_1',
      category: 'Video Editing',
      skill: 'video_editing',
      type: 'multiple_choice',
      question: 'What is your experience with video editing and production?',
      options: [
        'No experience - I have never edited videos',
        'Basic - I can do simple cuts and transitions using basic software',
        'Intermediate - I can create professional videos with effects, audio, and color correction',
        'Advanced - I can produce complex videos with motion graphics and advanced techniques',
        'Expert - I can direct video projects, manage production workflows, and lead teams'
      ]
    },
    
    // English Proficiency
    {
      id: 'english_1',
      category: 'English Proficiency',
      skill: 'english_proficiency',
      type: 'multiple_choice',
      question: 'How would you rate your English language proficiency?',
      options: [
        'Basic - I understand simple phrases and can communicate basic needs',
        'Elementary - I can handle routine tasks and simple conversations',
        'Intermediate - I can communicate effectively in most situations',
        'Advanced - I can express complex ideas and understand nuanced content',
        'Expert - I have native-level proficiency and can teach or translate'
      ]
    }
  ];

  const totalQuestions = questions.length;
  const progress = ((currentStep + 1) / totalQuestions) * 100;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAnswer = (questionId: string, skill: string, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [skill]: value
    }));
  };

  const nextQuestion = () => {
    if (currentStep < totalQuestions - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const submitAssessment = async () => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/courses/skill-assessment/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(answers),
      });

      if (response.ok) {
        const result = await response.json();

        if (result.success) {
          toast({
            title: "Assessment Complete! 🎉",
            description: `AI recommendations generated! Found ${result.recommendations_count || 'multiple'} personalized courses for you.`,
          });

          // Show success message with AI preview
          if (result.ai_analysis_preview) {
            setTimeout(() => {
              toast({
                title: "AI Analysis Ready",
                description: result.ai_analysis_preview,
              });
            }, 2000);
          }

          // Redirect to dashboard to see recommendations
          setTimeout(() => {
            navigate('/dashboard');
          }, 3000);
        } else {
          throw new Error(result.error || 'Failed to submit assessment');
        }
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit assessment');
      }
    } catch (error) {
      console.error('Error submitting assessment:', error);
      toast({
        title: "Error",
        description: "Failed to submit assessment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentQuestion = questions[currentStep];
  const isLastQuestion = currentStep === totalQuestions - 1;
  const hasAnswered = answers[currentQuestion?.skill] !== undefined;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <NavBar />
      
      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center items-center mb-4">
              <Brain className="h-12 w-12 text-blue-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Professional Skill Assessment</h1>
            </div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Help us understand your current skills so we can recommend the perfect courses for your learning journey.
            </p>
          </div>

          {/* Progress Bar */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center space-x-4">
                  <Badge variant="outline" className="px-3 py-1">
                    <Clock className="h-4 w-4 mr-1" />
                    {formatTime(timeSpent)}
                  </Badge>
                  <Badge variant="outline" className="px-3 py-1">
                    <Target className="h-4 w-4 mr-1" />
                    Question {currentStep + 1} of {totalQuestions}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">
                  {Math.round(progress)}% Complete
                </div>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>

          {/* Question Card */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge className="bg-blue-100 text-blue-800">
                  {currentQuestion.category}
                </Badge>
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-500">
                    {currentQuestion.type.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>
              <CardTitle className="text-xl mt-4">
                {currentQuestion.question}
              </CardTitle>
              {currentQuestion.scenario && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-blue-800 font-medium">Scenario:</p>
                  <p className="text-blue-700 mt-1">{currentQuestion.scenario}</p>
                </div>
              )}
            </CardHeader>
            
            <CardContent>
              <div className="space-y-3">
                {currentQuestion.options?.map((option, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                      answers[currentQuestion.skill] === index + 1
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                    onClick={() => handleAnswer(currentQuestion.id, currentQuestion.skill, index + 1)}
                  >
                    <div className="flex items-center">
                      <div className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                        answers[currentQuestion.skill] === index + 1
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {answers[currentQuestion.skill] === index + 1 && (
                          <CheckCircle className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <span className="text-gray-800">{option}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={prevQuestion}
              disabled={currentStep === 0}
              className="flex items-center"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <div className="flex items-center space-x-2">
              {Array.from({ length: totalQuestions }, (_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i === currentStep
                      ? 'bg-blue-500'
                      : i < currentStep
                      ? 'bg-green-500'
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            {isLastQuestion ? (
              <Button
                onClick={submitAssessment}
                disabled={!hasAnswered || isSubmitting}
                className="flex items-center"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Award className="h-4 w-4 mr-2" />
                    Complete Assessment
                  </>
                )}
              </Button>
            ) : (
              <Button
                onClick={nextQuestion}
                disabled={!hasAnswered}
                className="flex items-center"
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SkillAssessmentPage;
