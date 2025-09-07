
import React, { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { useSession } from '@/hooks/useAuth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  Star, 
  Clock, 
  Users, 
  BookOpen,
  Brain,
  Sparkles,
  ExternalLink,
  TrendingUp,
  Award
} from 'lucide-react';

interface Course {
  id: number;
  title: string;
  description: string;
  platform: 'Coursera' | 'Udemy' | 'edX';
  instructor: string;
  rating: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: string;
  category: string;
  enrollments: number;
  matchPercentage?: number;
  isRecommended?: boolean;
  aiReason?: string;
  url: string;
}

// Mock courses data from all three platforms
const mockCourses: Course[] = [
  // Coursera Courses
  {
    id: 1,
    title: "Machine Learning Specialization",
    description: "Learn the fundamentals of machine learning and deep learning with hands-on projects.",
    platform: "Coursera",
    instructor: "Andrew Ng",
    rating: 4.9,
    duration: "11 weeks",
    level: "Intermediate",
    price: "$49/month",
    category: "Machine Learning",
    enrollments: 850000,
    url: "https://coursera.org/specializations/machine-learning",
    matchPercentage: 98,
    isRecommended: true,
    aiReason: "Perfect match for your AI/ML interests and intermediate skill level"
  },
  {
    id: 2,
    title: "Google Data Analytics Certificate",
    description: "Prepare for a career in data analytics with Google's professional certificate program.",
    platform: "Coursera",
    instructor: "Google",
    rating: 4.7,
    duration: "6 months",
    level: "Beginner",
    price: "$39/month",
    category: "Data Science",
    enrollments: 500000,
    url: "https://coursera.org/professional-certificates/google-data-analytics"
  },
  // Udemy Courses
  {
    id: 3,
    title: "The Complete Web Developer Course 2024",
    description: "Learn web development from scratch with HTML, CSS, JavaScript, React, Node.js and more.",
    platform: "Udemy",
    instructor: "Rob Percival",
    rating: 4.5,
    duration: "30 hours",
    level: "Beginner",
    price: "$84.99",
    category: "Web Development",
    enrollments: 275000,
    url: "https://udemy.com/course/the-complete-web-developer-course-2",
    matchPercentage: 92,
    isRecommended: true,
    aiReason: "Great for building full-stack development skills"
  },
  {
    id: 4,
    title: "Python for Data Science and Machine Learning",
    description: "Learn how to use NumPy, Pandas, Seaborn, Matplotlib, Plotly, Scikit-Learn, and more!",
    platform: "Udemy",
    instructor: "Jose Portilla",
    rating: 4.6,
    duration: "25 hours",
    level: "Intermediate",
    price: "$94.99",
    category: "Data Science",
    enrollments: 180000,
    url: "https://udemy.com/course/python-for-data-science-and-machine-learning-bootcamp"
  },
  // edX Courses
  {
    id: 5,
    title: "CS50's Introduction to Computer Science",
    description: "Harvard's introduction to computer science and programming using C, Python, SQL, and more.",
    platform: "edX",
    instructor: "David Malan",
    rating: 4.8,
    duration: "12 weeks",
    level: "Beginner",
    price: "Free (Verified: $99)",
    category: "Computer Science",
    enrollments: 400000,
    url: "https://edx.org/course/introduction-computer-science-harvardx-cs50x",
    matchPercentage: 89,
    isRecommended: true,
    aiReason: "Excellent foundation for computer science fundamentals"
  },
  {
    id: 6,
    title: "MIT Introduction to Computational Thinking",
    description: "Learn computational thinking using the Julia programming language with applications to modeling.",
    platform: "edX",
    instructor: "MIT",
    rating: 4.7,
    duration: "15 weeks",
    level: "Advanced",
    price: "Free (Verified: $149)",
    category: "Computer Science",
    enrollments: 75000,
    url: "https://edx.org/course/introduction-to-computational-thinking-and-data-science"
  }
];

const Courses = () => {
  const { isAuthenticated, user } = useSession();
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>(mockCourses);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(false);
  const [showRecommendedOnly, setShowRecommendedOnly] = useState(false);

  useEffect(() => {
    filterCourses();
  }, [courses, searchQuery, selectedPlatform, selectedLevel, selectedCategory, showRecommendedOnly]);

  const filterCourses = () => {
    let filtered = courses;

    if (searchQuery) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedPlatform !== 'all') {
      filtered = filtered.filter(course => course.platform === selectedPlatform);
    }

    if (selectedLevel !== 'all') {
      filtered = filtered.filter(course => course.level === selectedLevel);
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    if (showRecommendedOnly && isAuthenticated) {
      filtered = filtered.filter(course => course.isRecommended);
    }

    // Sort by recommendation score if authenticated, otherwise by rating
    if (isAuthenticated) {
      filtered.sort((a, b) => (b.matchPercentage || 0) - (a.matchPercentage || 0));
    } else {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    setFilteredCourses(filtered);
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Coursera': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Udemy': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'edX': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const categories = [...new Set(courses.map(course => course.category))];

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow py-8 px-4 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4 flex items-center">
              <BookOpen className="mr-3 h-10 w-10 text-brand-blue" />
              {isAuthenticated ? 'Your Personalized Course Catalog' : 'Explore Courses from Top Platforms'}
            </h1>
            <p className="text-xl text-gray-600">
              {isAuthenticated 
                ? 'AI-curated courses from Coursera, Udemy, and edX tailored to your learning goals'
                : 'Discover 10,000+ courses from the world\'s leading learning platforms'
              }
            </p>
          </div>

          {/* Platform Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-blue-700">Coursera</h3>
                    <p className="text-2xl font-bold">3,500+</p>
                    <p className="text-sm text-gray-600">University courses & certificates</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Award className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-purple-700">Udemy</h3>
                    <p className="text-2xl font-bold">5,000+</p>
                    <p className="text-sm text-gray-600">Practical skills & bootcamps</p>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-full">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-green-700">edX</h3>
                    <p className="text-2xl font-bold">1,500+</p>
                    <p className="text-sm text-gray-600">Academic & professional programs</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-full">
                    <BookOpen className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* AI Recommendation Banner */}
          {isAuthenticated && (
            <Card className="mb-8 border-l-4 border-l-brand-purple bg-gradient-to-r from-purple-50 to-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Brain className="h-10 w-10 text-brand-purple mr-4" />
                    <div>
                      <h3 className="font-semibold text-xl flex items-center">
                        <Sparkles className="h-5 w-5 mr-2" />
                        AI-Powered Course Recommendations
                      </h3>
                      <p className="text-gray-600 mt-1">
                        Based on your skill assessment, learning preferences, and career goals. 
                        Courses are ranked by relevance and match percentage.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={showRecommendedOnly ? "default" : "outline"}
                      onClick={() => setShowRecommendedOnly(!showRecommendedOnly)}
                    >
                      {showRecommendedOnly ? 'Show All' : 'Recommended Only'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Search and Filters */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search courses, instructors, or topics..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline" className="flex items-center">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <select
                    value={selectedPlatform}
                    onChange={(e) => setSelectedPlatform(e.target.value)}
                    className="px-3 py-2 border rounded-md bg-white"
                  >
                    <option value="all">All Platforms</option>
                    <option value="Coursera">Coursera</option>
                    <option value="Udemy">Udemy</option>
                    <option value="edX">edX</option>
                  </select>

                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="px-3 py-2 border rounded-md bg-white"
                  >
                    <option value="all">All Levels</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>

                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-3 py-2 border rounded-md bg-white"
                  >
                    <option value="all">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-xl transition-all duration-300 group">
                <CardHeader>
                  <div className="flex justify-between items-start mb-3">
                    <Badge className={getPlatformColor(course.platform)}>
                      {course.platform}
                    </Badge>
                    {course.isRecommended && isAuthenticated && (
                      <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                        <Sparkles className="h-3 w-3 mr-1" />
                        {course.matchPercentage}% Match
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg leading-tight group-hover:text-brand-blue transition-colors">
                    {course.title}
                  </CardTitle>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {course.description}
                  </p>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {course.instructor}
                      </span>
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {course.duration}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 mr-1" />
                          <span className="text-sm font-medium">{course.rating}</span>
                        </div>
                        <Badge className={getLevelColor(course.level)} variant="secondary">
                          {course.level}
                        </Badge>
                      </div>
                      <span className="font-semibold text-brand-blue">
                        {course.price}
                      </span>
                    </div>

                    {course.aiReason && isAuthenticated && (
                      <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                        <p className="text-xs text-purple-700 flex items-start">
                          <Brain className="h-3 w-3 mr-1 mt-0.5 flex-shrink-0" />
                          {course.aiReason}
                        </p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button className="flex-1" variant="outline">
                        View Details
                      </Button>
                      <Button 
                        className="flex-1"
                        onClick={() => window.open(course.url, '_blank')}
                      >
                        Enroll Now
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="h-20 w-20 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-semibold text-gray-600 mb-3">
                No courses found
              </h3>
              <p className="text-gray-500 mb-6">
                Try adjusting your search criteria or filters to find more courses
              </p>
              <Button onClick={() => {
                setSearchQuery('');
                setSelectedPlatform('all');
                setSelectedLevel('all');
                setSelectedCategory('all');
                setShowRecommendedOnly(false);
              }}>
                Clear All Filters
              </Button>
            </div>
          )}

          {/* Load More */}
          {filteredCourses.length > 0 && (
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Courses
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Courses;
