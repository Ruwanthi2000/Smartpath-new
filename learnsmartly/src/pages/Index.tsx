
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import SkillAssessment from '@/components/SkillAssessment';
import { useSession } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import {
  Brain,
  BookOpen,
  Target,
  Zap,
  Users,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Globe,
  Star,
  Clock,
  DollarSign,
  ExternalLink,
  ClipboardList
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  instructor: string;
  platform: string;
  image: string;
  description: string;
  level: string;
  duration: string;
  rating: number;
  price: string;
  skills: string[];
  url: string;
  provider: string;
  match_percentage?: number;
  match_reason?: string;
}

const Index = () => {
  const { isAuthenticated, user } = useSession();
  const [showSkillAssessment, setShowSkillAssessment] = useState(false);
  const [hasCompletedAssessment, setHasCompletedAssessment] = useState(false);
  const [recommendations, setRecommendations] = useState<Course[]>([]);
  const [loadingRecommendations, setLoadingRecommendations] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (isAuthenticated) {
      checkSkillAssessment();
    }
  }, [isAuthenticated]);

  const checkSkillAssessment = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/courses/get-skill-assessment/', {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.assessment_completed) {
          setHasCompletedAssessment(true);
          fetchRecommendations();
        } else {
          setHasCompletedAssessment(false);
        }
      } else {
        setHasCompletedAssessment(false);
      }
    } catch (error) {
      console.error('Error checking skill assessment:', error);
      setHasCompletedAssessment(false);
    }
  };

  const fetchRecommendations = async () => {
    setLoadingRecommendations(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/api/courses/ai-recommendations/', {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setRecommendations(data.recommendations || []);

          // Show success message if recommendations were generated
          if (!data.from_cache && data.recommendations && data.recommendations.length > 0) {
            toast({
              title: "AI Recommendations Ready! 🤖",
              description: `Found ${data.recommendations.length} personalized courses based on your skills.`,
            });
          }
        } else {
          console.error('Failed to fetch recommendations:', data.error);
          if (data.assessment_required) {
            setHasCompletedAssessment(false);
          }
        }
      } else {
        console.error('Failed to fetch recommendations');
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    } finally {
      setLoadingRecommendations(false);
    }
  };

  const handleSkillAssessmentComplete = async () => {
    setShowSkillAssessment(false);
    setHasCompletedAssessment(true);

    toast({
      title: "Assessment Complete!",
      description: "Generating your personalized AI recommendations...",
    });

    await fetchRecommendations();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <div className="flex justify-center items-center mb-6">
            <Brain className="h-16 w-16 text-brand-blue mr-4" />
            <BookOpen className="h-16 w-16 text-brand-purple" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">
            AI-Powered Learning
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Discover your perfect courses from Coursera, Udemy, and edX with personalized
            AI recommendations based on your skills, goals, and learning style.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isAuthenticated ? (
              <>
                {!hasCompletedAssessment ? (
                  <Link to="/skill-assessment">
                    <Button
                      size="lg"
                      className="bg-brand-blue hover:bg-brand-blue/90 text-lg px-8 py-3"
                    >
                      <Brain className="mr-2 h-5 w-5" />
                      Take Professional Assessment
                    </Button>
                  </Link>
                ) : (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="h-5 w-5" />
                    <span className="text-lg font-medium">Assessment Complete!</span>
                  </div>
                )}
                <Link to="/dashboard">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>

              </>
            ) : (
              <>
                <Link to="/signup">
                  <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 text-lg px-8 py-3">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/how-it-works">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-3">
                    How It Works
                    <Sparkles className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </>
            )}
          </div>
          
          <div className="mt-12 flex justify-center items-center space-x-8 text-gray-500">
            <div className="flex items-center">
              <Globe className="h-5 w-5 mr-2" />
              <span>Coursera</span>
            </div>
            <div className="flex items-center">
              <Globe className="h-5 w-5 mr-2" />
              <span>Udemy</span>
            </div>
            <div className="flex items-center">
              <Globe className="h-5 w-5 mr-2" />
              <span>edX</span>
            </div>
          </div>
        </div>
      </section>

      {/* AI Recommendations Section */}
      {isAuthenticated && hasCompletedAssessment && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                <Sparkles className="inline-block h-8 w-8 mr-2 text-yellow-500" />
                Your AI-Powered Recommendations
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Based on your skill assessment, here are personalized course recommendations from top platforms
              </p>
            </div>

            {loadingRecommendations ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <span className="ml-4 text-lg text-gray-600">Generating AI recommendations...</span>
              </div>
            ) : recommendations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.slice(0, 6).map((course) => (
                  <Card key={course.id} className="h-full hover:shadow-lg transition-shadow duration-200">
                    <div className="relative">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://via.placeholder.com/400x200/3B82F6/FFFFFF?text=${course.platform}`;
                        }}
                      />
                      <Badge className="absolute top-2 right-2 bg-white text-black">
                        {course.platform}
                      </Badge>
                      {course.match_percentage && (
                        <Badge className="absolute top-2 left-2 bg-green-500 text-white">
                          {course.match_percentage}% Match
                        </Badge>
                      )}
                    </div>

                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg line-clamp-2 min-h-[3.5rem]">
                        {course.title}
                      </CardTitle>
                      <p className="text-sm text-gray-600">
                        by {course.instructor} • {course.provider}
                      </p>
                    </CardHeader>

                    <CardContent className="pt-0">
                      <p className="text-sm text-gray-700 mb-3 line-clamp-3">
                        {course.description}
                      </p>

                      {course.match_reason && (
                        <div className="mb-3 p-2 bg-blue-50 rounded-lg">
                          <p className="text-xs text-blue-700 font-medium">
                            <Brain className="inline h-3 w-3 mr-1" />
                            {course.match_reason}
                          </p>
                        </div>
                      )}

                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{course.rating}</span>
                        </div>
                        <Badge variant="outline">{course.level}</Badge>
                      </div>

                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">{course.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-4 w-4 text-gray-500" />
                          <span className="text-sm font-medium text-green-600">{course.price}</span>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="flex flex-wrap gap-1">
                          {course.skills.slice(0, 3).map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {course.skills.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{course.skills.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      <Button
                        className="w-full"
                        onClick={() => window.open(course.url, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Course
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Brain className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-lg text-gray-600">
                  Complete your skill assessment to get personalized recommendations!
                </p>
              </div>
            )}

            {recommendations.length > 6 && (
              <div className="text-center mt-8">
                <Link to="/dashboard">
                  <Button size="lg" variant="outline">
                    View All Recommendations
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Quick Workflow Overview */}
      {!isAuthenticated && (
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                How It Works
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Get personalized course recommendations in just a few simple steps
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ClipboardList className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">1. Take Assessment</h3>
                <p className="text-gray-600">
                  Complete our 10-minute skill assessment covering 11 different categories
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">2. AI Analysis</h3>
                <p className="text-gray-600">
                  Our AI analyzes your skills using RAG and LLM technology to understand your needs
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">3. Get Recommendations</h3>
                <p className="text-gray-600">
                  Receive personalized course recommendations from 100+ courses across top platforms
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Link to="/how-it-works">
                <Button size="lg" variant="outline">
                  Learn More About Our Process
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose LearnSmartly?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our AI-driven platform revolutionizes how you discover and choose online courses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Brain className="h-12 w-12 text-brand-blue mx-auto mb-4" />
                <CardTitle>AI-Powered Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our advanced AI analyzes your skills, preferences, and goals to recommend 
                  the most suitable courses from top platforms.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="h-12 w-12 text-brand-teal mx-auto mb-4" />
                <CardTitle>Personalized Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Take our comprehensive skill assessment to help our AI understand 
                  your current level and learning objectives.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Globe className="h-12 w-12 text-brand-purple mx-auto mb-4" />
                <CardTitle>Multi-Platform Access</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Access courses from Coursera, Udemy, and edX all in one place. 
                  Compare options and find the best fit for your needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">
              Get personalized course recommendations in just 3 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-brand-blue text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Sign Up & Assess</h3>
              <p className="text-gray-600">
                Create your account and complete our comprehensive skill assessment 
                to help us understand your learning profile.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-brand-teal text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Set Preferences</h3>
              <p className="text-gray-600">
                Tell us about your learning style, time availability, budget, 
                and preferred platforms to personalize your experience.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-brand-purple text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Recommendations</h3>
              <p className="text-gray-600">
                Receive AI-curated course recommendations tailored specifically 
                to your goals and learning preferences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-brand-blue mb-2">10K+</div>
              <div className="text-gray-600">Courses Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-teal mb-2">3</div>
              <div className="text-gray-600">Learning Platforms</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-purple mb-2">95%</div>
              <div className="text-gray-600">Match Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-blue mb-2">24/7</div>
              <div className="text-gray-600">AI Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-brand-blue to-brand-purple text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of learners who have found their perfect courses with LearnSmartly
          </p>
          
          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-brand-blue">
                  Browse Courses
                  <BookOpen className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      <Footer />

      {/* Skill Assessment Dialog */}
      <Dialog open={showSkillAssessment} onOpenChange={setShowSkillAssessment}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">
              <Brain className="inline-block h-6 w-6 mr-2 text-blue-600" />
              Skill Assessment
            </DialogTitle>
          </DialogHeader>
          <SkillAssessment
            onComplete={handleSkillAssessmentComplete}
            onClose={() => setShowSkillAssessment(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
