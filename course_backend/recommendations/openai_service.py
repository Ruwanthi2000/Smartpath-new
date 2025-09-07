import os
import json
import requests
import logging
from typing import List, Dict, Any
from django.conf import settings
from openai import OpenAI
from courses.external_api_service import ExternalCourseAPIService

logger = logging.getLogger(__name__)

class OpenAIRecommendationService:
    def __init__(self):
        self.client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))
        self.external_api = ExternalCourseAPIService()
        
    def generate_course_recommendations(self, user_profile: Dict, skill_assessment: Dict, num_recommendations: int = 5) -> List[Dict]:
        """Generate personalized course recommendations using OpenAI"""
        
        # Create a comprehensive user profile prompt
        prompt = self._create_user_profile_prompt(user_profile, skill_assessment)
        
        try:
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {
                        "role": "system",
                        "content": """You are an AI learning advisor that recommends online courses. 
                        Based on user profiles and skill assessments, recommend courses from platforms like 
                        Coursera, Udemy, edX, Pluralsight, and LinkedIn Learning. 
                        
                        Return recommendations as a JSON array with this structure:
                        [
                            {
                                "title": "Course Title",
                                "platform": "Platform Name",
                                "instructor": "Instructor Name",
                                "level": "Beginner/Intermediate/Advanced",
                                "duration": "X hours/weeks",
                                "rating": 4.5,
                                "price": "$XX or Free",
                                "skills": ["skill1", "skill2"],
                                "description": "Brief description",
                                "match_reason": "Why this course matches the user",
                                "match_percentage": 85
                            }
                        ]
                        
                        Focus on courses that match the user's skill level, interests, and learning goals.
                        Provide realistic course information and ensure variety in platforms and topics."""
                    },
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                max_tokens=2000,
                temperature=0.7
            )
            
            # Parse the response
            content = response.choices[0].message.content
            
            # Try to extract JSON from the response
            try:
                # Find JSON array in the response
                start_idx = content.find('[')
                end_idx = content.rfind(']') + 1
                if start_idx != -1 and end_idx != 0:
                    json_str = content[start_idx:end_idx]
                    recommendations = json.loads(json_str)
                    return recommendations[:num_recommendations]
                else:
                    # Fallback to parsing the entire content as JSON
                    recommendations = json.loads(content)
                    return recommendations[:num_recommendations]
            except json.JSONDecodeError:
                # If JSON parsing fails, return fallback recommendations
                return self._get_fallback_recommendations(user_profile, num_recommendations)
                
        except Exception as e:
            print(f"OpenAI API error: {e}")
            return self._get_fallback_recommendations(user_profile, num_recommendations)
    
    def _create_user_profile_prompt(self, user_profile: Dict, skill_assessment: Dict) -> str:
        """Create a detailed prompt based on user profile and skill assessment"""
        
        prompt_parts = [
            f"User Profile:",
            f"- Username: {user_profile.get('username', 'Unknown')}",
            f"- Current Skill Level: {user_profile.get('current_skill_level', 'beginner')}",
            f"- Preferred Languages: {user_profile.get('preferred_languages', 'English')}",
        ]
        
        # Add preferences if available
        preferences = user_profile.get('preferences', {})
        if preferences:
            prompt_parts.extend([
                f"\nLearning Preferences:",
                f"- Difficulty: {preferences.get('preferred_difficulty', 'beginner')}",
                f"- Learning Style: {preferences.get('learning_style', 'visual')}",
                f"- Time Availability: {preferences.get('time_availability', '1-5')} hours/week",
                f"- Budget: {preferences.get('budget_range', 'free')}",
                f"- Primary Goal: {preferences.get('primary_goal', 'skill_upgrade')}",
                f"- Career Goals: {preferences.get('career_goals', 'Not specified')}",
                f"- Interests: {preferences.get('interests', 'Not specified')}",
                f"- Preferred Platforms: {preferences.get('preferred_platforms', 'coursera,udemy,edx')}",
            ])
        
        # Add skill assessment if available
        if skill_assessment:
            prompt_parts.extend([
                f"\nSkill Assessment (1=No Experience, 5=Expert):",
                f"- Programming: {skill_assessment.get('programming_skills', 1)}/5",
                f"- Data Analysis: {skill_assessment.get('data_analysis', 1)}/5",
                f"- Web Development: {skill_assessment.get('web_development', 1)}/5",
                f"- Mobile Development: {skill_assessment.get('mobile_development', 1)}/5",
                f"- Machine Learning: {skill_assessment.get('machine_learning', 1)}/5",
                f"- Project Management: {skill_assessment.get('project_management', 1)}/5",
                f"- Digital Marketing: {skill_assessment.get('digital_marketing', 1)}/5",
                f"- Business Analysis: {skill_assessment.get('business_analysis', 1)}/5",
                f"- Graphic Design: {skill_assessment.get('graphic_design', 1)}/5",
                f"- Video Editing: {skill_assessment.get('video_editing', 1)}/5",
            ])
        
        prompt_parts.append(f"\nPlease recommend {5} courses that would be most beneficial for this user's learning journey.")
        
        return "\n".join(prompt_parts)
    
    def _get_fallback_recommendations(self, user_profile: Dict, num_recommendations: int) -> List[Dict]:
        """Provide fallback recommendations when OpenAI API fails"""
        
        skill_level = user_profile.get('current_skill_level', 'beginner')
        preferences = user_profile.get('preferences', {})
        primary_goal = preferences.get('primary_goal', 'skill_upgrade')
        
        fallback_courses = [
            {
                "title": "Python for Everybody Specialization",
                "platform": "Coursera",
                "instructor": "Charles Severance",
                "level": "Beginner",
                "duration": "8 months",
                "rating": 4.8,
                "price": "Free",
                "skills": ["Python", "Programming", "Data Structures"],
                "description": "Learn to program and analyze data with Python",
                "match_reason": "Perfect for beginners starting their programming journey",
                "match_percentage": 90
            },
            {
                "title": "The Complete Web Developer Course 2024",
                "platform": "Udemy",
                "instructor": "Rob Percival",
                "level": "Beginner",
                "duration": "30 hours",
                "rating": 4.5,
                "price": "$84.99",
                "skills": ["HTML", "CSS", "JavaScript", "React"],
                "description": "Learn web development from scratch",
                "match_reason": "Comprehensive course for web development skills",
                "match_percentage": 85
            },
            {
                "title": "Introduction to Data Science",
                "platform": "edX",
                "instructor": "MIT",
                "level": "Intermediate",
                "duration": "12 weeks",
                "rating": 4.6,
                "price": "Free",
                "skills": ["Data Science", "Python", "Statistics"],
                "description": "Learn the fundamentals of data science",
                "match_reason": "Great for developing analytical skills",
                "match_percentage": 80
            },
            {
                "title": "Digital Marketing Fundamentals",
                "platform": "LinkedIn Learning",
                "instructor": "Brad Batesole",
                "level": "Beginner",
                "duration": "2 hours",
                "rating": 4.4,
                "price": "$29.99/month",
                "skills": ["Digital Marketing", "SEO", "Social Media"],
                "description": "Master the basics of digital marketing",
                "match_reason": "Essential for modern business skills",
                "match_percentage": 75
            },
            {
                "title": "Machine Learning Course",
                "platform": "Coursera",
                "instructor": "Andrew Ng",
                "level": "Intermediate",
                "duration": "11 weeks",
                "rating": 4.9,
                "price": "$49/month",
                "skills": ["Machine Learning", "Python", "AI"],
                "description": "Learn machine learning algorithms and applications",
                "match_reason": "Industry-standard ML course for career advancement",
                "match_percentage": 88
            }
        ]
        
        # Filter based on skill level and preferences
        filtered_courses = []
        for course in fallback_courses:
            if skill_level == 'beginner' and course['level'] in ['Beginner', 'Intermediate']:
                filtered_courses.append(course)
            elif skill_level == 'intermediate' and course['level'] in ['Intermediate', 'Advanced']:
                filtered_courses.append(course)
            elif skill_level == 'advanced':
                filtered_courses.append(course)
        
        return filtered_courses[:num_recommendations] if filtered_courses else fallback_courses[:num_recommendations]

    def _get_fallback_recommendations_with_real_courses(self, skill_assessment: Dict, num_recommendations: int) -> List[Dict]:
        """Get fallback recommendations using real courses from external APIs"""
        try:
            # Get courses based on skill assessment
            all_courses = []

            # Identify areas where user needs improvement (skill level 1-2)
            improvement_areas = []
            for skill, level in skill_assessment.items():
                if level <= 2:
                    skill_name = skill.replace('_', ' ').title()
                    improvement_areas.append(skill_name)

            # Get courses for improvement areas
            for area in improvement_areas[:2]:  # Top 2 improvement areas
                courses = self.external_api.get_all_courses(area, 3)
                for platform in ['coursera', 'udemy', 'edx']:
                    if platform in courses:
                        for course in courses[platform]:
                            course['match_percentage'] = 75 + (len(all_courses) * 2)  # Decreasing match
                            course['match_reason'] = f"Recommended to improve your {area.lower()} skills"
                            all_courses.append(course)

            # Also get some courses for strong areas (skill level 3+)
            strong_areas = []
            for skill, level in skill_assessment.items():
                if level >= 3:
                    skill_name = skill.replace('_', ' ').title()
                    strong_areas.append(skill_name)

            for area in strong_areas[:1]:  # Top 1 strong area
                courses = self.external_api.get_all_courses(area, 2)
                for platform in ['coursera', 'udemy', 'edx']:
                    if platform in courses:
                        for course in courses[platform]:
                            course['match_percentage'] = 85 + (len(all_courses) * 1)
                            course['match_reason'] = f"Advanced course to enhance your {area.lower()} expertise"
                            all_courses.append(course)

            return all_courses[:num_recommendations]

        except Exception as e:
            logger.error(f"Error getting fallback recommendations: {e}")
            return self._get_basic_fallback_recommendations(num_recommendations)

    def _get_basic_fallback_recommendations(self, num_recommendations: int) -> List[Dict]:
        """Basic fallback recommendations when all else fails"""
        basic_courses = [
            {
                "title": "Python for Everybody Specialization",
                "platform": "Coursera",
                "instructor": "Charles Severance",
                "level": "Beginner",
                "duration": "8 months",
                "rating": 4.8,
                "price": "Free",
                "skills": ["Python", "Programming"],
                "description": "Learn to Program and Analyze Data with Python",
                "match_reason": "Great starting point for programming",
                "match_percentage": 80,
                "image": "https://d3c33hcgiwev3.cloudfront.net/imageAssetProxy.v1/python-course.png",
                "url": "https://www.coursera.org/specializations/python"
            },
            {
                "title": "The Complete Web Developer Course",
                "platform": "Udemy",
                "instructor": "Rob Percival",
                "level": "Beginner",
                "duration": "30 hours",
                "rating": 4.5,
                "price": "$84.99",
                "skills": ["HTML", "CSS", "JavaScript"],
                "description": "Learn Web Development from scratch",
                "match_reason": "Comprehensive web development foundation",
                "match_percentage": 75,
                "image": "https://img-c.udemycdn.com/course/750x422/web-dev-course.jpg",
                "url": "https://www.udemy.com/course/the-complete-web-developer-course-2/"
            }
        ]
        return basic_courses[:num_recommendations]
