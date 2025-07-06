
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Star } from 'lucide-react';

export interface CourseCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  enrolledStudents: number;
  rating: number;
  matchPercentage?: number; // AI match percentage
}

const CourseCard: React.FC<CourseCardProps> = ({
  id,
  title,
  description,
  image,
  category,
  level,
  duration,
  enrolledStudents,
  rating,
  matchPercentage,
}) => {
  return (
    <Link to={`/courses/${id}`}>
      <Card className="h-full overflow-hidden card-hover">
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          <Badge className="absolute top-3 left-3 bg-white text-gray-800">
            {category}
          </Badge>
          {matchPercentage && (
            <Badge className="absolute top-3 right-3 bg-brand-purple text-white">
              {matchPercentage}% Match
            </Badge>
          )}
        </div>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-lg line-clamp-2">{title}</h3>
            <Badge
              variant={
                level === 'Beginner'
                  ? 'outline'
                  : level === 'Intermediate'
                  ? 'secondary'
                  : 'default'
              }
              className={
                level === 'Beginner'
                  ? 'border-green-500 text-green-500'
                  : level === 'Intermediate'
                  ? 'bg-brand-teal'
                  : 'bg-brand-blue'
              }
            >
              {level}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 text-sm line-clamp-3 mb-4">{description}</p>
          <div className="flex items-center text-sm text-gray-500 space-x-4">
            <div className="flex items-center">
              <Clock size={14} className="mr-1" />
              {duration}
            </div>
            <div className="flex items-center">
              <Users size={14} className="mr-1" />
              {enrolledStudents.toLocaleString()}
            </div>
            <div className="flex items-center text-amber-500">
              <Star size={14} className="mr-1 fill-current" />
              {rating.toFixed(1)}
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-gray-50 py-2">
          <p className="text-sm font-medium text-brand-blue">View Course</p>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default CourseCard;
