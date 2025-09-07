import React, { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { useSession } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/hooks/use-toast';
import { 
  Settings, 
  Brain, 
  Clock, 
  DollarSign, 
  Globe, 
  BookOpen,
  Save
} from 'lucide-react';

interface Preferences {
  platforms: string[];
  maxPrice: number;
  preferredDuration: string;
  difficultyLevels: string[];
  learningStyle: string[];
  categories: string[];
  notifications: {
    email: boolean;
    recommendations: boolean;
    progress: boolean;
  };
  aiRecommendations: boolean;
}

const Preferences = () => {
  const { isAuthenticated } = useSession();
  const [preferences, setPreferences] = useState<Preferences>({
    platforms: ['Coursera', 'Udemy', 'edX'],
    maxPrice: 100,
    preferredDuration: 'any',
    difficultyLevels: ['Beginner', 'Intermediate'],
    learningStyle: ['Video Lectures'],
    categories: [],
    notifications: {
      email: true,
      recommendations: true,
      progress: false,
    },
    aiRecommendations: true,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const platforms = ['Coursera', 'Udemy', 'edX'];
  const difficultyLevels = ['Beginner', 'Intermediate', 'Advanced'];
  const learningStyles = [
    'Video Lectures',
    'Interactive Coding',
    'Reading Materials',
    'Project-Based Learning',
    'Quizzes & Assessments'
  ];
  const categories = [
    'Web Development',
    'Data Science',
    'Mobile Development',
    'Machine Learning',
    'Cybersecurity',
    'Cloud Computing',
    'Business',
    'Design',
    'Marketing'
  ];

  useEffect(() => {
    if (isAuthenticated) {
      fetchPreferences();
    }
  }, [isAuthenticated]);

  const fetchPreferences = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/preferences/', {
        credentials: 'include',
      });

      if (response.ok) {
        const data = await response.json();
        setPreferences(data);
      }
    } catch (error) {
      console.error('Failed to fetch preferences:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    
    try {
      const response = await fetch('http://127.0.0.1:8000/api/preferences/', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(preferences),
      });

      if (response.ok) {
        toast({
          title: "Preferences Saved",
          description: "Your learning preferences have been updated successfully.",
        });
      } else {
        throw new Error('Failed to save preferences');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save preferences. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handlePlatformChange = (platform: string, checked: boolean) => {
    setPreferences(prev => ({
      ...prev,
      platforms: checked
        ? [...prev.platforms, platform]
        : prev.platforms.filter(p => p !== platform)
    }));
  };

  const handleDifficultyChange = (level: string, checked: boolean) => {
    setPreferences(prev => ({
      ...prev,
      difficultyLevels: checked
        ? [...prev.difficultyLevels, level]
        : prev.difficultyLevels.filter(l => l !== level)
    }));
  };

  const handleLearningStyleChange = (style: string, checked: boolean) => {
    setPreferences(prev => ({
      ...prev,
      learningStyle: checked
        ? [...prev.learningStyle, style]
        : prev.learningStyle.filter(s => s !== style)
    }));
  };

  const handleCategoryChange = (category: string, checked: boolean) => {
    setPreferences(prev => ({
      ...prev,
      categories: checked
        ? [...prev.categories, category]
        : prev.categories.filter(c => c !== category)
    }));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col">
        <NavBar />
        <div className="flex-grow flex items-center justify-center">
          <Card className="max-w-md">
            <CardContent className="p-6 text-center">
              <Settings className="h-16 w-16 text-brand-blue mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">Sign In Required</h2>
              <p className="text-gray-600 mb-4">
                Please sign in to manage your learning preferences.
              </p>
              <Button onClick={() => window.location.href = '/login'} className="w-full">
                Sign In
              </Button>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <NavBar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue mx-auto mb-4"></div>
            <p className="text-gray-600">Loading preferences...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow py-8 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2 flex items-center">
              <Settings className="mr-3 h-8 w-8 text-brand-blue" />
              Learning Preferences
            </h1>
            <p className="text-gray-600">
              Customize your learning experience to get better AI-powered course recommendations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Platform Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-5 w-5 mr-2" />
                  Preferred Platforms
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {platforms.map((platform) => (
                    <div key={platform} className="flex items-center space-x-2">
                      <Checkbox
                        id={platform}
                        checked={preferences.platforms.includes(platform)}
                        onCheckedChange={(checked) => 
                          handlePlatformChange(platform, checked as boolean)
                        }
                      />
                      <Label htmlFor={platform}>{platform}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Budget Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  Budget Range
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label>Maximum Price: ${preferences.maxPrice}</Label>
                    <Slider
                      value={[preferences.maxPrice]}
                      onValueChange={(value) => 
                        setPreferences(prev => ({ ...prev, maxPrice: value[0] }))
                      }
                      max={500}
                      min={0}
                      step={10}
                      className="mt-2"
                    />
                  </div>
                  <p className="text-sm text-gray-500">
                    Set to $0 for free courses only
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Difficulty Levels */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Difficulty Levels
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {difficultyLevels.map((level) => (
                    <div key={level} className="flex items-center space-x-2">
                      <Checkbox
                        id={level}
                        checked={preferences.difficultyLevels.includes(level)}
                        onCheckedChange={(checked) => 
                          handleDifficultyChange(level, checked as boolean)
                        }
                      />
                      <Label htmlFor={level}>{level}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Style */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="h-5 w-5 mr-2" />
                  Learning Style
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {learningStyles.map((style) => (
                    <div key={style} className="flex items-center space-x-2">
                      <Checkbox
                        id={style}
                        checked={preferences.learningStyle.includes(style)}
                        onCheckedChange={(checked) => 
                          handleLearningStyleChange(style, checked as boolean)
                        }
                      />
                      <Label htmlFor={style}>{style}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Interested Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {categories.map((category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox
                        id={category}
                        checked={preferences.categories.includes(category)}
                        onCheckedChange={(checked) => 
                          handleCategoryChange(category, checked as boolean)
                        }
                      />
                      <Label htmlFor={category}>{category}</Label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI & Notifications */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>AI & Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="ai-recommendations">AI-Powered Recommendations</Label>
                      <p className="text-sm text-gray-500">
                        Enable personalized course recommendations based on your profile
                      </p>
                    </div>
                    <Switch
                      id="ai-recommendations"
                      checked={preferences.aiRecommendations}
                      onCheckedChange={(checked) => 
                        setPreferences(prev => ({ ...prev, aiRecommendations: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="email-notifications">Email Notifications</Label>
                      <p className="text-sm text-gray-500">
                        Receive updates about new courses and features
                      </p>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={preferences.notifications.email}
                      onCheckedChange={(checked) => 
                        setPreferences(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, email: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="recommendation-notifications">New Recommendations</Label>
                      <p className="text-sm text-gray-500">
                        Get notified when new courses match your preferences
                      </p>
                    </div>
                    <Switch
                      id="recommendation-notifications"
                      checked={preferences.notifications.recommendations}
                      onCheckedChange={(checked) => 
                        setPreferences(prev => ({
                          ...prev,
                          notifications: { ...prev.notifications, recommendations: checked }
                        }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Save Button */}
          <div className="mt-8 text-center">
            <Button
              onClick={handleSave}
              disabled={saving}
              size="lg"
              className="bg-brand-blue hover:bg-brand-blue/90"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Preferences
                </>
              )}
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Preferences;
