import React, { useState } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  ChevronRight,
  Target,
  TrendingUp,
  Award,
  Brain,
  Code,
  Database,
  Smartphone,
  Shield,
  Cloud,
  Briefcase,
  Palette,
  BarChart
} from 'lucide-react';

interface LearningPath {
  id: number;
  title: string;
  description: string;
  category: string;
  icon: React.ReactNode;
  duration: string;
  courses: number;
  level: string;
  skills: string[];
  progress?: number;
  isEnrolled?: boolean;
  estimatedHours: number;
  rating: number;
  students: number;
}

const learningPaths: LearningPath[] = [
  {
    id: 1,
    title: "Full-Stack Web Development",
    description: "Master both frontend and backend development with modern technologies like React, Node.js, and databases.",
    category: "Web Development",
    icon: <Code className="h-6 w-6" />,
    duration: "6 months",
    courses: 8,
    level: "Beginner to Advanced",
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js", "MongoDB", "Git"],
    estimatedHours: 240,
    rating: 4.8,
    students: 15420,
    progress: 35,
    isEnrolled: true
  },
  {
    id: 2,
    title: "Data Science & Machine Learning",
    description: "Learn data analysis, visualization, and machine learning algorithms using Python and popular libraries.",
    category: "Data Science",
    icon: <Database className="h-6 w-6" />,
    duration: "8 months",
    courses: 10,
    level: "Intermediate",
    skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "SQL"],
    estimatedHours: 320,
    rating: 4.9,
    students: 12850
  },
  {
    id: 3,
    title: "Mobile App Development",
    description: "Build native and cross-platform mobile applications for iOS and Android using React Native and Flutter.",
    category: "Mobile Development",
    icon: <Smartphone className="h-6 w-6" />,
    duration: "5 months",
    courses: 6,
    level: "Intermediate",
    skills: ["React Native", "Flutter", "Dart", "iOS", "Android", "Firebase"],
    estimatedHours: 200,
    rating: 4.7,
    students: 8930
  },
  {
    id: 4,
    title: "Cybersecurity Specialist",
    description: "Comprehensive cybersecurity training covering ethical hacking, network security, and incident response.",
    category: "Cybersecurity",
    icon: <Shield className="h-6 w-6" />,
    duration: "7 months",
    courses: 9,
    level: "Intermediate to Advanced",
    skills: ["Network Security", "Ethical Hacking", "Cryptography", "Incident Response", "Risk Assessment"],
    estimatedHours: 280,
    rating: 4.8,
    students: 6750
  },
  {
    id: 5,
    title: "Cloud Computing & DevOps",
    description: "Master cloud platforms (AWS, Azure, GCP) and DevOps practices for scalable application deployment.",
    category: "Cloud Computing",
    icon: <Cloud className="h-6 w-6" />,
    duration: "6 months",
    courses: 7,
    level: "Intermediate",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform", "Linux"],
    estimatedHours: 240,
    rating: 4.8,
    students: 9420
  },
  {
    id: 6,
    title: "Digital Marketing Mastery",
    description: "Complete digital marketing education covering SEO, social media, content marketing, and analytics.",
    category: "Marketing",
    icon: <BarChart className="h-6 w-6" />,
    duration: "4 months",
    courses: 6,
    level: "Beginner to Intermediate",
    skills: ["SEO", "Google Ads", "Social Media", "Content Marketing", "Analytics", "Email Marketing"],
    estimatedHours: 160,
    rating: 4.6,
    students: 11200
  }
];

const LearningPaths = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filteredPaths, setFilteredPaths] = useState(learningPaths);

  const categories = ['all', ...new Set(learningPaths.map(path => path.category))];

  React.useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredPaths(learningPaths);
    } else {
      setFilteredPaths(learningPaths.filter(path => path.category === selectedCategory));
    }
  }, [selectedCategory]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Web Development': return <Code className="h-5 w-5" />;
      case 'Data Science': return <Database className="h-5 w-5" />;
      case 'Mobile Development': return <Smartphone className="h-5 w-5" />;
      case 'Cybersecurity': return <Shield className="h-5 w-5" />;
      case 'Cloud Computing': return <Cloud className="h-5 w-5" />;
      case 'Marketing': return <BarChart className="h-5 w-5" />;
      default: return <BookOpen className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow py-8 px-4 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-4 flex items-center">
              <Target className="mr-3 h-10 w-10 text-brand-blue" />
              Learning Paths
            </h1>
            <p className="text-xl text-gray-600">
              Structured learning journeys designed to take you from beginner to expert in your chosen field.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold">50+</p>
                <p className="text-sm text-gray-600">Learning Paths</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold">100K+</p>
                <p className="text-sm text-gray-600">Active Learners</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold">85%</p>
                <p className="text-sm text-gray-600">Completion Rate</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <p className="text-2xl font-bold">4.8</p>
                <p className="text-sm text-gray-600">Average Rating</p>
              </CardContent>
            </Card>
          </div>

          {/* Category Filter */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className="flex items-center"
                  >
                    {category !== 'all' && getCategoryIcon(category)}
                    <span className={category !== 'all' ? 'ml-2' : ''}>
                      {category === 'all' ? 'All Paths' : category}
                    </span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Learning Paths Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredPaths.map((path) => (
              <Card key={path.id} className="hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center">
                      <div className="bg-brand-blue/10 p-3 rounded-lg mr-4">
                        {path.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl mb-2">{path.title}</CardTitle>
                        <Badge variant="secondary">{path.category}</Badge>
                      </div>
                    </div>
                    {path.isEnrolled && (
                      <Badge className="bg-green-100 text-green-800">Enrolled</Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <p className="text-gray-600">{path.description}</p>

                  {/* Progress (if enrolled) */}
                  {path.isEnrolled && path.progress && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{path.progress}% Complete</span>
                      </div>
                      <Progress value={path.progress} />
                    </div>
                  )}

                  {/* Path Stats */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-400 mr-2" />
                      <span>{path.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <BookOpen className="h-4 w-4 text-gray-400 mr-2" />
                      <span>{path.courses} courses</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-2" />
                      <span>{path.rating} ({path.students.toLocaleString()} students)</span>
                    </div>
                    <div className="flex items-center">
                      <Target className="h-4 w-4 text-gray-400 mr-2" />
                      <span>{path.level}</span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="font-semibold mb-2">Skills You'll Learn:</h4>
                    <div className="flex flex-wrap gap-2">
                      {path.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button className="flex-1">
                      {path.isEnrolled ? 'Continue Learning' : 'Start Path'}
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="outline">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AI Recommendation CTA */}
          <Card className="mt-12 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <CardContent className="p-8 text-center">
              <Brain className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Get Personalized Learning Path Recommendations</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Take our AI-powered skill assessment to receive customized learning path recommendations 
                based on your current skills, career goals, and learning preferences.
              </p>
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600">
                Take Skill Assessment
                <Target className="ml-2 h-5 w-5" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LearningPaths;