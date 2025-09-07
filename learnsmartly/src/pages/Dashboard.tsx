import React, { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { useSession } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import SkillAssessment from '@/components/SkillAssessment';
import {
  Brain,
  BookOpen,
  Target,
  TrendingUp,
  Clock,
  Award,
  ArrowRight,
  Sparkles,
  Star,
  ExternalLink
} from 'lucide-react';

interface Course {
  title: string;
  platform: string;
  instructor: string;
  level: string;
  duration: string;
  rating: number;
  price: string;
  skills: string[];
  description: string;
  match_reason: string;
  match_percentage: number;
}

const Dashboard = () => {
  const { user, isAuthenticated } = useSession();
  const { toast } = useToast();
  const [recommendedCourses, setRecommendedCourses] = useState<Course[]>([]);
  const [learningProgress, setLearningProgress] = useState(0);
  const [hasCompletedAssessment, setHasCompletedAssessment] = useState(false);
  const [showSkillAssessment, setShowSkillAssessment] = useState(false);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated]);

  const fetchDashboardData = async () => {
    try {
      setIsLoadingRecommendations(true);

      // Check if user has completed skill assessment
      const assessmentResponse = await fetch('http://127.0.0.1:8000/api/skill-assessment/', {
        credentials: 'include',
      });

      if (assessmentResponse.ok) {
        setHasCompletedAssessment(true);

        // Fetch personalized recommendations
        const recommendationsResponse = await fetch('http://127.0.0.1:8000/api/recommendations/personalized/', {
          credentials: 'include',
        });

        if (recommendationsResponse.ok) {
          const data = await recommendationsResponse.json();
          setRecommendedCourses(data.recommendations.slice(0, 6));
        }
      } else {
        setHasCompletedAssessment(false);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoadingRecommendations(false);
    }
  };

  const handleSkillAssessmentComplete = async (assessmentData: any) => {
    setShowSkillAssessment(false);
    setHasCompletedAssessment(true);

    toast({
      title: "Assessment Complete!",
      description: "Generating your personalized course recommendations...",
    });

    // Refresh recommendations
    await fetchDashboardData();
  };

  const startSkillAssessment = () => {
    setShowSkillAssessment(true);
  };

  if (!isAuthenticated) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow py-8 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user?.username}! 👋
            </h1>
            <p className="text-gray-600">
              Your AI-powered learning journey continues. Here's what we recommend for you today.
            </p>
          </div>

          {/* Assessment CTA */}
          {!hasCompletedAssessment && (
            <Card className="mb-8 border-l-4 border-l-brand-blue bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Brain className="h-8 w-8 text-brand-blue mr-4" />
                    <div>
                      <h3 className="font-semibold text-lg">Complete Your Skill Assessment</h3>
                      <p className="text-gray-600">
                        Help our AI understand your learning needs and get personalized course recommendations
                      </p>
                    </div>
                  </div>
                  <Button
                    className="bg-brand-blue hover:bg-brand-blue/90"
                    onClick={startSkillAssessment}
                  >
                    Start Assessment
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <BookOpen className="h-8 w-8 text-brand-blue" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Recommended Courses</p>
                    <p className="text-2xl font-bold">{recommendedCourses.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Target className="h-8 w-8 text-brand-teal" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Learning Goals</p>
                    <p className="text-2xl font-bold">3</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-brand-purple" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Progress</p>
                    <p className="text-2xl font-bold">{learningProgress}%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Award className="h-8 w-8 text-yellow-500" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Certificates</p>
                    <p className="text-2xl font-bold">0</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Recommendations */}
          {hasCompletedAssessment && recommendedCourses.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Sparkles className="h-5 w-5 text-brand-purple mr-2" />
                  AI-Powered Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {isLoadingRecommendations ? (
                    <div className="col-span-3 text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-blue mx-auto mb-4"></div>
                      <p className="text-gray-600">Generating personalized recommendations...</p>
                    </div>
                  ) : (
                    recommendedCourses.map((course, index) => (
                      <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-brand-blue">
                            {course.match_percentage}% Match
                          </span>
                          <span className="text-xs text-gray-500">{course.platform}</span>
                        </div>
                        <h4 className="font-semibold mb-2">{course.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">
                          by {course.instructor}
                        </p>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                          {course.description}
                        </p>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center text-sm text-gray-500">
                            <Clock className="h-4 w-4 mr-1" />
                            {course.duration}
                          </div>
                          <div className="flex items-center text-sm text-gray-500">
                            <Star className="h-4 w-4 mr-1 text-yellow-500" />
                            {course.rating}
                          </div>
                        </div>
                        <div className="mb-3">
                          <div className="flex flex-wrap gap-1">
                            {course.skills.slice(0, 3).map((skill, skillIndex) => (
                              <span key={skillIndex} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="text-xs text-gray-600 mb-3">
                          <strong>Why this matches:</strong> {course.match_reason}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-green-600">{course.price}</span>
                          <Button size="sm" variant="outline">
                            View Course
                            <ExternalLink className="ml-1 h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="mt-6 text-center">
                  <Link to="/courses">
                    <Button variant="outline">
                      View All Recommendations
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Continue Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Pick up where you left off or explore new courses tailored to your interests.
                </p>
                <Link to="/courses">
                  <Button className="w-full">Browse Courses</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Update Preferences</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Refine your learning preferences to get better AI recommendations.
                </p>
                <Link to="/preferences">
                  <Button variant="outline" className="w-full">
                    Manage Preferences
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />

      {/* Skill Assessment Modal */}
      {showSkillAssessment && (
        <SkillAssessment
          onComplete={handleSkillAssessmentComplete}
          onClose={() => setShowSkillAssessment(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
