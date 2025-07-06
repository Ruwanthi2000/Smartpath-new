
import { useState, useEffect } from 'react';
import { coursesAPI, recommendationsAPI } from '@/services/api';
import { toast } from '@/hooks/use-toast';

export type Course = {
  id: string;
  title: string;
  description: string;
  image: string;
  instructor: string;
  duration: number;
  difficulty_level: string;
  categories: { id: string; name: string }[];
  matchPercentage?: number;
};

type UseCourseResult = {
  courses: Course[];
  recommendedCourses: Course[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
};

export const useCourses = (): UseCourseResult => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [recommendedCourses, setRecommendedCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourses = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Fetch all courses
      const coursesData = await coursesAPI.getAllCourses();
      setCourses(coursesData);
      
      try {
        // Fetch recommended courses (this may fail if user hasn't completed assessment)
        const recommendationsData = await recommendationsAPI.getRecommendedCourses();
        
        // Map recommendations to courses with match percentages
        const mappedRecommendations = recommendationsData.map((rec: any) => ({
          ...rec.course,
          matchPercentage: Math.round(rec.score * 100),
          reason: rec.reason
        }));
        
        setRecommendedCourses(mappedRecommendations);
      } catch (recError) {
        console.log('No recommendations available yet', recError);
        // Not setting an error since regular courses are still available
      }
    } catch (err) {
      console.error('Error fetching courses:', err);
      setError('Failed to load courses. Please try again later.');
      toast({
        title: "Error",
        description: "Failed to load courses. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch courses on component mount
  useEffect(() => {
    fetchCourses();
  }, []);

  return {
    courses,
    recommendedCourses,
    isLoading,
    error,
    refetch: fetchCourses
  };
};

export default useCourses;
