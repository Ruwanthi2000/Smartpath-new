import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Clock, DollarSign, ExternalLink, Search, Filter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
}

interface ExternalCoursesData {
  coursera: Course[];
  udemy: Course[];
  edx: Course[];
  total_count: number;
}

const ExternalCourses: React.FC = () => {
  const [courses, setCourses] = useState<ExternalCoursesData>({
    coursera: [],
    udemy: [],
    edx: [],
    total_count: 0
  });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const { toast } = useToast();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async (search = '', platform = 'all', level = 'all') => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (platform !== 'all') params.append('platform', platform);
      if (level !== 'all') params.append('level', level);
      params.append('limit', '10');

      const response = await fetch(`http://127.0.0.1:8000/api/courses/external/?${params}`);

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setCourses(data.courses);
        } else {
          throw new Error(data.error || 'Failed to fetch courses');
        }
      } else {
        throw new Error('Failed to fetch courses');
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      toast({
        title: "Error",
        description: "Failed to load courses. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchCourses(searchQuery, selectedPlatform, selectedLevel);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const CourseCard: React.FC<{ course: Course }> = ({ course }) => (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200">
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
      </div>
      
      <CardHeader className="pb-2">
        <CardTitle className="text-lg line-clamp-2 min-h-[3.5rem]">
          {course.title}
        </CardTitle>
        <CardDescription className="text-sm text-gray-600">
          by {course.instructor} • {course.provider}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm text-gray-700 mb-3 line-clamp-3">
          {course.description}
        </p>
        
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
  );

  const PlatformTab: React.FC<{ platform: string; courses: Course[] }> = ({ platform, courses }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.length > 0 ? (
        courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))
      ) : (
        <div className="col-span-full text-center py-8">
          <p className="text-gray-500">No courses found for {platform}</p>
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Explore Courses from Top Platforms
        </h1>
        <p className="text-gray-600 mb-6">
          Discover courses from Coursera, Udemy, and edX with real-time data and ratings.
        </p>
        
        {/* Search and Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search for courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pl-10"
            />
          </div>
          
          <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              <SelectItem value="coursera">Coursera</SelectItem>
              <SelectItem value="udemy">Udemy</SelectItem>
              <SelectItem value="edx">edX</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedLevel} onValueChange={setSelectedLevel}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
          
          <Button onClick={handleSearch} className="w-full md:w-auto">
            <Filter className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>
      </div>

      {/* Course Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All ({courses.total_count})</TabsTrigger>
          <TabsTrigger value="coursera">Coursera ({courses.coursera.length})</TabsTrigger>
          <TabsTrigger value="udemy">Udemy ({courses.udemy.length})</TabsTrigger>
          <TabsTrigger value="edx">edX ({courses.edx.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="mt-6">
          <div className="space-y-8">
            {courses.coursera.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-blue-600">Coursera Courses</h2>
                <PlatformTab platform="Coursera" courses={courses.coursera} />
              </div>
            )}
            {courses.udemy.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-purple-600">Udemy Courses</h2>
                <PlatformTab platform="Udemy" courses={courses.udemy} />
              </div>
            )}
            {courses.edx.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-red-600">edX Courses</h2>
                <PlatformTab platform="edX" courses={courses.edx} />
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="coursera" className="mt-6">
          <PlatformTab platform="Coursera" courses={courses.coursera} />
        </TabsContent>
        
        <TabsContent value="udemy" className="mt-6">
          <PlatformTab platform="Udemy" courses={courses.udemy} />
        </TabsContent>
        
        <TabsContent value="edx" className="mt-6">
          <PlatformTab platform="edX" courses={courses.edx} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ExternalCourses;
