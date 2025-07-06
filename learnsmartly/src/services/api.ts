
/**
 * API service for communicating with the Django backend
 */

// Base API URL - change this to your production URL when deploying
const API_BASE_URL = 'http://localhost:8000/api';

// Get the auth token from localStorage
const getToken = () => localStorage.getItem('token');

// Headers for authenticated requests
const getAuthHeaders = () => ({
  'Authorization': `Bearer ${getToken()}`,
  'Content-Type': 'application/json',
});

// Generic request handler with error handling
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    
    if (!response.ok) {
      // Attempt to parse error message from response if available
      try {
        const errorData = await response.json();
        throw new Error(errorData.message || `API error: ${response.status}`);
      } catch (e) {
        throw new Error(`API error: ${response.status}`);
      }
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Authentication API
export const authAPI = {
  login: async (username: string, password: string) => {
    return apiRequest('/auth/token/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
  },
  
  register: async (userData: any) => {
    return apiRequest('/users/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
  },
  
  getUserProfile: async () => {
    return apiRequest('/users/me/', {
      headers: getAuthHeaders(),
    });
  },
};

// Courses API
export const coursesAPI = {
  getAllCourses: async () => {
    return apiRequest('/courses/', {
      headers: getAuthHeaders(),
    });
  },
  
  getCourseById: async (courseId: string) => {
    return apiRequest(`/courses/${courseId}/`, {
      headers: getAuthHeaders(),
    });
  },
  
  getUserCourses: async () => {
    return apiRequest('/courses/user-interactions/', {
      headers: getAuthHeaders(),
    });
  },
  
  enrollInCourse: async (courseId: string) => {
    return apiRequest('/courses/user-interactions/', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        course: courseId,
        is_enrolled: true,
      }),
    });
  },
  
  bookmarkCourse: async (courseId: string, isBookmarked: boolean) => {
    return apiRequest('/courses/user-interactions/', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        course: courseId,
        is_bookmarked: isBookmarked,
      }),
    });
  },
  
  updateCourseProgress: async (courseId: string, progress: number) => {
    return apiRequest('/courses/user-interactions/', {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        course: courseId,
        progress: progress,
      }),
    });
  },
};

// Recommendations API
export const recommendationsAPI = {
  getAssessmentQuestions: async () => {
    return apiRequest('/recommendations/questions/', {
      headers: getAuthHeaders(),
    });
  },
  
  submitAssessmentResponses: async (responses: any[]) => {
    return apiRequest('/recommendations/responses/', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(responses),
    });
  },
  
  getRecommendedCourses: async () => {
    return apiRequest('/recommendations/courses/', {
      headers: getAuthHeaders(),
    });
  },
};

export default {
  auth: authAPI,
  courses: coursesAPI,
  recommendations: recommendationsAPI,
};
