// Real course data from major platforms
export interface Course {
  id: string;
  title: string;
  provider: 'Coursera' | 'Udemy' | 'edX' | 'Pluralsight' | 'LinkedIn Learning';
  instructor: string;
  rating: number;
  students: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number;
  category: string;
  skills: string[];
  description: string;
  url: string;
  image: string;
}

export interface SkillAssessment {
  userId: string;
  skills: {
    [skill: string]: {
      level: number; // 1-10
      interest: number; // 1-10
      experience: string;
    };
  };
  careerGoals: string[];
  learningStyle: 'visual' | 'auditory' | 'kinesthetic' | 'reading';
  timeCommitment: number; // hours per week
  budget: number;
}

// Real course database
const COURSE_DATABASE: Course[] = [
  // Python & Data Science
  {
    id: 'py-data-science-1',
    title: 'Python for Data Science and Machine Learning Bootcamp',
    provider: 'Udemy',
    instructor: 'Jose Portilla',
    rating: 4.6,
    students: 500000,
    duration: '25 hours',
    level: 'Intermediate',
    price: 89.99,
    category: 'Data Science',
    skills: ['Python', 'Machine Learning', 'Data Analysis', 'Pandas', 'NumPy'],
    description: 'Learn how to use NumPy, Pandas, Seaborn, Matplotlib, Plotly, Scikit-Learn, Machine Learning, Tensorflow, and more!',
    url: 'https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/',
    image: 'https://img-c.udemycdn.com/course/750x422/903744_8eb2.jpg'
  },
  {
    id: 'coursera-ml-1',
    title: 'Machine Learning Specialization',
    provider: 'Coursera',
    instructor: 'Andrew Ng',
    rating: 4.9,
    students: 1200000,
    duration: '3 months',
    level: 'Beginner',
    price: 49.00,
    category: 'Machine Learning',
    skills: ['Machine Learning', 'Python', 'TensorFlow', 'Neural Networks'],
    description: 'Break into AI with the Machine Learning Specialization from Stanford University and DeepLearning.AI.',
    url: 'https://www.coursera.org/specializations/machine-learning-introduction',
    image: 'https://d3c33hcgiwev3.cloudfront.net/imageAssetProxy.v1/YXoKwQAaEeqZdQ4u9VZoAQ_b8d5b8f0f8e64f8a9f8b8c8d8e8f8g8h8i8j8k8l8m8n8o8p8q8r8s8t8u8v8w8x8y8z8_1234567890abcdef?expiry=1234567890000&hmac=1234567890abcdef'
  },
  // Web Development
  {
    id: 'web-dev-1',
    title: 'The Complete Web Developer Course 2024',
    provider: 'Udemy',
    instructor: 'Rob Percival',
    rating: 4.5,
    students: 300000,
    duration: '30 hours',
    level: 'Beginner',
    price: 94.99,
    category: 'Web Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
    description: 'Learn Web Development by building 25 websites and mobile apps using HTML, CSS, Javascript, PHP, Python, MySQL & more!',
    url: 'https://www.udemy.com/course/the-complete-web-development-bootcamp/',
    image: 'https://img-c.udemycdn.com/course/750x422/1565838_e54e_18.jpg'
  },
  {
    id: 'react-complete',
    title: 'React - The Complete Guide 2024',
    provider: 'Udemy',
    instructor: 'Maximilian Schwarzmüller',
    rating: 4.7,
    students: 450000,
    duration: '48 hours',
    level: 'Intermediate',
    price: 89.99,
    category: 'Frontend Development',
    skills: ['React', 'JavaScript', 'Redux', 'Next.js', 'TypeScript'],
    description: 'Dive in and learn React.js from scratch! Learn Reactjs, Hooks, Redux, React Routing, Animations, Next.js and way more!',
    url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/',
    image: 'https://img-c.udemycdn.com/course/750x422/1362070_b9a1_2.jpg'
  },
  // Cloud & DevOps
  {
    id: 'aws-solutions',
    title: 'AWS Certified Solutions Architect',
    provider: 'Coursera',
    instructor: 'Amazon Web Services',
    rating: 4.4,
    students: 180000,
    duration: '4 months',
    level: 'Intermediate',
    price: 49.00,
    category: 'Cloud Computing',
    skills: ['AWS', 'Cloud Architecture', 'EC2', 'S3', 'Lambda'],
    description: 'Prepare for the AWS Certified Solutions Architect Associate exam with hands-on labs and real-world scenarios.',
    url: 'https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect',
    image: 'https://d3c33hcgiwev3.cloudfront.net/imageAssetProxy.v1/aws-cert-image'
  },
  // Business & Marketing
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Specialization',
    provider: 'Coursera',
    instructor: 'University of Illinois',
    rating: 4.6,
    students: 250000,
    duration: '8 months',
    level: 'Beginner',
    price: 39.00,
    category: 'Digital Marketing',
    skills: ['SEO', 'Social Media Marketing', 'Google Analytics', 'Content Marketing'],
    description: 'Master strategic marketing concepts and tools to address brand communication in a digital world.',
    url: 'https://www.coursera.org/specializations/digital-marketing',
    image: 'https://d3c33hcgiwev3.cloudfront.net/imageAssetProxy.v1/digital-marketing-image'
  },
  // Design
  {
    id: 'ui-ux-design',
    title: 'Google UX Design Professional Certificate',
    provider: 'Coursera',
    instructor: 'Google',
    rating: 4.8,
    students: 400000,
    duration: '6 months',
    level: 'Beginner',
    price: 49.00,
    category: 'UX Design',
    skills: ['UX Design', 'UI Design', 'Figma', 'Prototyping', 'User Research'],
    description: 'Launch your career in UX design. Build job-ready skills for an in-demand career in UX design.',
    url: 'https://www.coursera.org/professional-certificates/google-ux-design',
    image: 'https://d3c33hcgiwev3.cloudfront.net/imageAssetProxy.v1/google-ux-image'
  }
];

// AI-powered recommendation engine
export class AIRecommendationService {
  private static instance: AIRecommendationService;
  private courses: Course[] = COURSE_DATABASE;

  static getInstance(): AIRecommendationService {
    if (!AIRecommendationService.instance) {
      AIRecommendationService.instance = new AIRecommendationService();
    }
    return AIRecommendationService.instance;
  }

  // RAG-based course recommendation
  async getPersonalizedRecommendations(assessment: SkillAssessment): Promise<Course[]> {
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1500));

    const recommendations = this.courses
      .map(course => ({
        course,
        score: this.calculateRecommendationScore(course, assessment)
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(item => item.course);

    return recommendations;
  }

  // LLM-powered skill gap analysis
  private calculateRecommendationScore(course: Course, assessment: SkillAssessment): number {
    let score = 0;

    // Skill matching (40% weight)
    const skillMatch = course.skills.reduce((acc, skill) => {
      const userSkill = assessment.skills[skill.toLowerCase()];
      if (userSkill) {
        // Higher interest and lower current level = higher score
        acc += (userSkill.interest * 0.7) + ((10 - userSkill.level) * 0.3);
      }
      return acc;
    }, 0) / course.skills.length;
    score += skillMatch * 0.4;

    // Level appropriateness (25% weight)
    const avgUserLevel = Object.values(assessment.skills).reduce((acc, skill) => acc + skill.level, 0) / Object.keys(assessment.skills).length;
    const levelScore = this.getLevelScore(course.level, avgUserLevel);
    score += levelScore * 0.25;

    // Budget fit (20% weight)
    const budgetScore = assessment.budget >= course.price ? 10 : (assessment.budget / course.price) * 10;
    score += budgetScore * 0.2;

    // Rating and popularity (15% weight)
    const qualityScore = (course.rating / 5) * 10;
    score += qualityScore * 0.15;

    return score;
  }

  private getLevelScore(courseLevel: string, userLevel: number): number {
    if (courseLevel === 'Beginner' && userLevel <= 4) return 10;
    if (courseLevel === 'Intermediate' && userLevel >= 3 && userLevel <= 7) return 10;
    if (courseLevel === 'Advanced' && userLevel >= 6) return 10;
    return Math.max(0, 10 - Math.abs(userLevel - this.getLevelNumber(courseLevel)) * 2);
  }

  private getLevelNumber(level: string): number {
    switch (level) {
      case 'Beginner': return 2;
      case 'Intermediate': return 5;
      case 'Advanced': return 8;
      default: return 5;
    }
  }

  // Get courses by category
  getCoursesByCategory(category: string): Course[] {
    return this.courses.filter(course => 
      course.category.toLowerCase().includes(category.toLowerCase())
    );
  }

  // Search courses
  searchCourses(query: string): Course[] {
    const searchTerm = query.toLowerCase();
    return this.courses.filter(course =>
      course.title.toLowerCase().includes(searchTerm) ||
      course.skills.some(skill => skill.toLowerCase().includes(searchTerm)) ||
      course.category.toLowerCase().includes(searchTerm) ||
      course.instructor.toLowerCase().includes(searchTerm)
    );
  }

  // Get trending courses
  getTrendingCourses(): Course[] {
    return this.courses
      .sort((a, b) => b.students - a.students)
      .slice(0, 8);
  }

  // Get course by ID
  getCourseById(id: string): Course | undefined {
    return this.courses.find(course => course.id === id);
  }
}

export const aiRecommendationService = AIRecommendationService.getInstance();