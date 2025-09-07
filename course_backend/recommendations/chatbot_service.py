import os
import json
import logging
from typing import List, Dict, Any
from openai import OpenAI
from django.core.cache import cache
from courses.external_api_service import ExternalCourseAPIService

logger = logging.getLogger(__name__)

class OpenAIChatbotService:
    """OpenAI-powered chatbot for course recommendations and learning guidance"""
    
    def __init__(self):
        self.client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))
        self.external_api = ExternalCourseAPIService()
        
    def get_chat_response(self, user_message: str, user_context: Dict = None, conversation_history: List[Dict] = None) -> Dict:
        """Get chatbot response using OpenAI"""
        try:
            # Build conversation context
            messages = self._build_conversation_context(user_message, user_context, conversation_history)
            
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=messages,
                max_tokens=1000,
                temperature=0.7
            )
            
            bot_response = response.choices[0].message.content
            
            # Check if user is asking for course recommendations
            if self._is_course_recommendation_query(user_message):
                courses = self._get_relevant_courses_for_query(user_message, user_context)
                return {
                    'response': bot_response,
                    'type': 'course_recommendation',
                    'courses': courses,
                    'has_courses': len(courses) > 0
                }
            
            return {
                'response': bot_response,
                'type': 'general',
                'courses': [],
                'has_courses': False
            }
            
        except Exception as e:
            logger.error(f"Chatbot error: {e}")
            return {
                'response': "I'm sorry, I'm having trouble processing your request right now. Please try again later.",
                'type': 'error',
                'courses': [],
                'has_courses': False
            }
    
    def _build_conversation_context(self, user_message: str, user_context: Dict = None, conversation_history: List[Dict] = None) -> List[Dict]:
        """Build conversation context for OpenAI"""
        
        # System message with context about the user
        system_content = """You are LearnSmartly AI, a helpful educational assistant that helps users find the best online courses and provides learning guidance. 

You have access to courses from major platforms like Coursera, Udemy, and edX. You can:
1. Recommend courses based on user skills and interests
2. Provide learning path guidance
3. Answer questions about programming, data science, web development, and other technical topics
4. Help users understand course content and difficulty levels
5. Suggest study strategies and career advice

Be conversational, helpful, and encouraging. If users ask about specific courses or learning paths, provide detailed and personalized recommendations."""

        if user_context:
            system_content += f"""

User Context:
- Username: {user_context.get('username', 'User')}
- Current Skill Level: {user_context.get('current_skill_level', 'beginner')}
- Preferred Languages: {user_context.get('preferred_languages', 'English')}
"""
            
            # Add skill assessment info if available
            if 'skill_assessment' in user_context:
                skills_info = []
                for skill, level in user_context['skill_assessment'].items():
                    skill_name = skill.replace('_', ' ').title()
                    level_name = ['No Experience', 'Basic', 'Intermediate', 'Advanced', 'Expert'][level - 1]
                    skills_info.append(f"{skill_name}: {level_name}")
                
                system_content += f"""
User Skills Assessment:
{chr(10).join(skills_info)}
"""

        messages = [{"role": "system", "content": system_content}]
        
        # Add conversation history
        if conversation_history:
            for msg in conversation_history[-10:]:  # Keep last 10 messages
                messages.append({
                    "role": msg.get('role', 'user'),
                    "content": msg.get('content', '')
                })
        
        # Add current user message
        messages.append({"role": "user", "content": user_message})
        
        return messages
    
    def _is_course_recommendation_query(self, message: str) -> bool:
        """Check if the user is asking for course recommendations"""
        course_keywords = [
            'course', 'courses', 'learn', 'study', 'tutorial', 'training',
            'recommend', 'suggestion', 'best course', 'good course',
            'programming', 'python', 'javascript', 'web development',
            'data science', 'machine learning', 'ai', 'artificial intelligence'
        ]
        
        message_lower = message.lower()
        return any(keyword in message_lower for keyword in course_keywords)
    
    def _get_relevant_courses_for_query(self, message: str, user_context: Dict = None) -> List[Dict]:
        """Get relevant courses based on user query"""
        try:
            # Extract key terms from the message
            query_terms = self._extract_query_terms(message)
            
            if not query_terms:
                return []
            
            # Get courses from external APIs
            all_courses = []
            for term in query_terms[:2]:  # Limit to top 2 terms
                courses = self.external_api.get_all_courses(term, 3)
                for platform in ['coursera', 'udemy', 'edx']:
                    if platform in courses:
                        all_courses.extend(courses[platform])
            
            # Remove duplicates and limit results
            seen_titles = set()
            unique_courses = []
            for course in all_courses:
                if course['title'] not in seen_titles:
                    seen_titles.add(course['title'])
                    unique_courses.append(course)
            
            return unique_courses[:5]  # Return top 5 courses
            
        except Exception as e:
            logger.error(f"Error getting courses for query: {e}")
            return []
    
    def _extract_query_terms(self, message: str) -> List[str]:
        """Extract relevant search terms from user message"""
        # Common learning topics and their variations
        topic_mapping = {
            'python': ['python', 'py'],
            'javascript': ['javascript', 'js', 'node.js', 'react', 'vue'],
            'web development': ['web development', 'web dev', 'frontend', 'backend', 'full stack'],
            'data science': ['data science', 'data analysis', 'analytics'],
            'machine learning': ['machine learning', 'ml', 'ai', 'artificial intelligence'],
            'programming': ['programming', 'coding', 'development'],
            'mobile development': ['mobile', 'android', 'ios', 'flutter', 'react native'],
            'database': ['database', 'sql', 'mysql', 'postgresql', 'mongodb'],
            'cloud': ['cloud', 'aws', 'azure', 'gcp', 'google cloud'],
            'cybersecurity': ['security', 'cybersecurity', 'ethical hacking'],
            'design': ['design', 'ui', 'ux', 'graphic design'],
            'business': ['business', 'management', 'marketing', 'entrepreneurship']
        }
        
        message_lower = message.lower()
        found_terms = []
        
        for topic, keywords in topic_mapping.items():
            if any(keyword in message_lower for keyword in keywords):
                found_terms.append(topic)
        
        return found_terms
    
    def get_learning_path_suggestion(self, user_skills: Dict, target_skill: str) -> Dict:
        """Get a learning path suggestion for a specific skill"""
        try:
            prompt = f"""Based on the user's current skills and their goal to learn {target_skill}, 
            create a structured learning path with recommended courses.
            
            Current Skills: {json.dumps(user_skills, indent=2)}
            Target Skill: {target_skill}
            
            Provide a step-by-step learning path with:
            1. Prerequisites (if any)
            2. Beginner courses
            3. Intermediate courses
            4. Advanced/Specialized courses
            5. Estimated timeline
            6. Key milestones
            
            Format as a structured response with clear sections."""
            
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are an expert learning path advisor."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=1500,
                temperature=0.7
            )
            
            learning_path = response.choices[0].message.content
            
            # Get relevant courses for this learning path
            courses = self.external_api.get_all_courses(target_skill, 8)
            
            return {
                'learning_path': learning_path,
                'recommended_courses': courses,
                'target_skill': target_skill
            }
            
        except Exception as e:
            logger.error(f"Error generating learning path: {e}")
            return {
                'learning_path': f"I'd recommend starting with beginner courses in {target_skill} and gradually progressing to more advanced topics.",
                'recommended_courses': {"coursera": [], "udemy": [], "edx": [], "total_count": 0},
                'target_skill': target_skill
            }
    
    def get_course_comparison(self, course_titles: List[str]) -> Dict:
        """Compare multiple courses and provide recommendations"""
        try:
            # Get course details for comparison
            all_courses = []
            for title in course_titles:
                courses = self.external_api.get_all_courses(title, 2)
                for platform in ['coursera', 'udemy', 'edx']:
                    if platform in courses:
                        all_courses.extend(courses[platform])
            
            if not all_courses:
                return {'comparison': 'No courses found for comparison.', 'courses': []}
            
            # Create comparison prompt
            courses_info = json.dumps([{
                'title': course['title'],
                'platform': course['platform'],
                'level': course['level'],
                'duration': course['duration'],
                'rating': course['rating'],
                'price': course['price'],
                'skills': course['skills']
            } for course in all_courses], indent=2)
            
            prompt = f"""Compare these courses and provide a detailed analysis:
            
            {courses_info}
            
            Provide:
            1. Overview of each course
            2. Pros and cons
            3. Best suited for (beginner/intermediate/advanced)
            4. Value for money analysis
            5. Final recommendation
            
            Be objective and helpful in your comparison."""
            
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are an expert course reviewer and advisor."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=1500,
                temperature=0.7
            )
            
            return {
                'comparison': response.choices[0].message.content,
                'courses': all_courses
            }
            
        except Exception as e:
            logger.error(f"Error comparing courses: {e}")
            return {
                'comparison': 'Unable to compare courses at the moment.',
                'courses': []
            }
