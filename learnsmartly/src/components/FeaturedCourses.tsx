
import React from 'react';
import { Button } from '@/components/ui/button';
import CourseCard, { CourseCardProps } from './CourseCard';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Mock data for demonstration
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
  }
];

const FeaturedCourses: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Courses</h2>
            <p className="text-gray-600">Top-rated courses recommended by our AI for you</p>
          </div>
          <Link to="/courses">
            <Button variant="outline" className="mt-4 md:mt-0 group">
              View All Courses
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;
