
import React, { useState } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import CourseCard, { CourseCardProps } from '@/components/CourseCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';

// Mock categories
const categories = [
  'Web Development',
  'Data Science',
  'AI & ML',
  'Cloud Computing',
  'Mobile Development',
  'DevOps',
  'Cybersecurity',
  'UI/UX Design',
  'Business',
  'Marketing',
];

// Mock levels
const levels = ['Beginner', 'Intermediate', 'Advanced'];

// Mock durations
const durations = ['< 4 weeks', '4-8 weeks', '8-12 weeks', '> 12 weeks'];

// Mock data for courses
const mockCourses: CourseCardProps[] = [
  {
    id: '1',
    title: 'Machine Learning Fundamentals',
    description: 'Learn the basics of machine learning algorithms and their applications in real-world scenarios.',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'AI & ML',
    level: 'Beginner',
    duration: '8 weeks',
    enrolledStudents: 4850,
    rating: 4.8,
    matchPercentage: 98,
  },
  {
    id: '2',
    title: 'Advanced Web Development with React',
    description: 'Master the art of building modern web applications with React, Redux, and related technologies.',
    image: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Web Development',
    level: 'Intermediate',
    duration: '10 weeks',
    enrolledStudents: 3720,
    rating: 4.6,
    matchPercentage: 85,
  },
  {
    id: '3',
    title: 'Data Science for Business',
    description: 'Learn how to apply data science techniques to solve business problems and make data-driven decisions.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '12 weeks',
    enrolledStudents: 2980,
    rating: 4.7,
    matchPercentage: 92,
  },
  {
    id: '4',
    title: 'Cloud Architecture on AWS',
    description: 'Become a cloud architect and learn to design, deploy, and manage applications on AWS.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Cloud Computing',
    level: 'Advanced',
    duration: '14 weeks',
    enrolledStudents: 1890,
    rating: 4.9,
    matchPercentage: 78,
  },
  {
    id: '5',
    title: 'iOS App Development with Swift',
    description: 'Learn how to build iPhone and iPad applications using Swift and Xcode.',
    image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Mobile Development',
    level: 'Intermediate',
    duration: '10 weeks',
    enrolledStudents: 2560,
    rating: 4.5,
    matchPercentage: 75,
  },
  {
    id: '6',
    title: 'Cybersecurity Fundamentals',
    description: 'Master the essential principles and practices of modern cybersecurity.',
    image: 'https://images.unsplash.com/photo-1563206767-0c8705383021?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Cybersecurity',
    level: 'Beginner',
    duration: '8 weeks',
    enrolledStudents: 3150,
    rating: 4.7,
    matchPercentage: 88,
  },
  {
    id: '7',
    title: 'DevOps CI/CD Pipeline Implementation',
    description: 'Learn how to implement continuous integration and continuous deployment pipelines.',
    image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'DevOps',
    level: 'Advanced',
    duration: '6 weeks',
    enrolledStudents: 1780,
    rating: 4.8,
    matchPercentage: 83,
  },
  {
    id: '8',
    title: 'UI/UX Design Principles',
    description: 'Master the fundamentals of user interface and user experience design.',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'UI/UX Design',
    level: 'Beginner',
    duration: '8 weeks',
    enrolledStudents: 4200,
    rating: 4.6,
    matchPercentage: 92,
  },
  {
    id: '9',
    title: 'Digital Marketing Strategy',
    description: 'Develop effective digital marketing strategies for businesses of all sizes.',
    image: 'https://images.unsplash.com/photo-1571677246347-5040e090e18b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Marketing',
    level: 'Intermediate',
    duration: '6 weeks',
    enrolledStudents: 3850,
    rating: 4.4,
    matchPercentage: 72,
  },
  {
    id: '10',
    title: 'Business Analytics with Python',
    description: 'Learn how to use Python for business analytics and decision-making.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Business',
    level: 'Intermediate',
    duration: '10 weeks',
    enrolledStudents: 2670,
    rating: 4.5,
    matchPercentage: 80,
  },
  {
    id: '11',
    title: 'Deep Learning Specialization',
    description: 'Advanced course on neural networks and deep learning techniques.',
    image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'AI & ML',
    level: 'Advanced',
    duration: '16 weeks',
    enrolledStudents: 1950,
    rating: 4.9,
    matchPercentage: 95,
  },
  {
    id: '12',
    title: 'Frontend Development with Vue.js',
    description: 'Learn how to build modern web interfaces with Vue.js framework.',
    image: 'https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Web Development',
    level: 'Intermediate',
    duration: '8 weeks',
    enrolledStudents: 2840,
    rating: 4.7,
    matchPercentage: 82,
  },
];

const Courses: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState<number[]>([0]);
  const [showFilters, setShowFilters] = useState(false);

  // Filter courses based on search and filters
  const filteredCourses = mockCourses.filter((course) => {
    // Search filter
    const matchesSearch = searchTerm === '' || 
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Category filter
    const matchesCategory = selectedCategories.length === 0 || 
      selectedCategories.includes(course.category);
    
    // Level filter
    const matchesLevel = selectedLevels.length === 0 || 
      selectedLevels.includes(course.level);
    
    // Duration filter (simplified)
    const matchesDuration = selectedDurations.length === 0 || 
      selectedDurations.some(duration => course.duration.includes(duration));
    
    // Rating filter
    const matchesRating = course.rating >= ratingFilter[0];
    
    return matchesSearch && matchesCategory && matchesLevel && matchesDuration && matchesRating;
  });

  // Clear all filters
  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedLevels([]);
    setSelectedDurations([]);
    setRatingFilter([0]);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow py-12 px-4">
        <div className="container mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl font-bold mb-2">Explore Courses</h1>
            <p className="text-gray-600">Discover courses tailored to your learning goals</p>
          </div>
          
          <div className="mb-8 flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                placeholder="Search for courses..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button 
              variant="outline" 
              className="md:w-auto"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={18} className="mr-2" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </Button>
          </div>
          
          {showFilters && (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold flex items-center">
                  <SlidersHorizontal size={18} className="mr-2" />
                  Filters
                </h2>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearFilters} 
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  <X size={14} className="mr-1" />
                  Clear All
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Categories */}
                <div>
                  <h3 className="font-medium mb-3">Categories</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center">
                        <Checkbox
                          id={`category-${category}`}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedCategories([...selectedCategories, category]);
                            } else {
                              setSelectedCategories(selectedCategories.filter(c => c !== category));
                            }
                          }}
                        />
                        <Label htmlFor={`category-${category}`} className="ml-2">
                          {category}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Levels */}
                <div>
                  <h3 className="font-medium mb-3">Level</h3>
                  <div className="space-y-2">
                    {levels.map((level) => (
                      <div key={level} className="flex items-center">
                        <Checkbox
                          id={`level-${level}`}
                          checked={selectedLevels.includes(level)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedLevels([...selectedLevels, level]);
                            } else {
                              setSelectedLevels(selectedLevels.filter(l => l !== level));
                            }
                          }}
                        />
                        <Label htmlFor={`level-${level}`} className="ml-2">
                          {level}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Duration */}
                <div>
                  <h3 className="font-medium mb-3">Duration</h3>
                  <div className="space-y-2">
                    {durations.map((duration) => (
                      <div key={duration} className="flex items-center">
                        <Checkbox
                          id={`duration-${duration}`}
                          checked={selectedDurations.includes(duration)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedDurations([...selectedDurations, duration]);
                            } else {
                              setSelectedDurations(selectedDurations.filter(d => d !== duration));
                            }
                          }}
                        />
                        <Label htmlFor={`duration-${duration}`} className="ml-2">
                          {duration}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Rating */}
                <div>
                  <h3 className="font-medium mb-3">Minimum Rating: {ratingFilter[0].toFixed(1)}</h3>
                  <Slider
                    value={ratingFilter}
                    min={0}
                    max={5}
                    step={0.1}
                    onValueChange={setRatingFilter}
                    className="py-4"
                  />
                </div>
              </div>
            </div>
          )}
          
          {filteredCourses.length > 0 ? (
            <>
              <p className="text-gray-500 mb-4">{filteredCourses.length} courses found</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} {...course} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold mb-2">No courses found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
              <Button onClick={clearFilters}>Clear All Filters</Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Courses;
