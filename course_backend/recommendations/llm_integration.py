import json
import random
from typing import List, Dict, Any

class MockLLMService:
    """
    Mock LLM service for generating course recommendations and explanations
    In production, this would integrate with OpenAI, Hugging Face, or other LLM APIs
    """
    
    def __init__(self):
        self.templates = {
            'recommendation_explanation': [
                "Based on your interest in {query} and your {difficulty_level} skill level, I recommend this course because it matches your {learning_style} learning style.",
                "This course is perfect for you because it covers {query} topics at a {difficulty_level} level, which aligns with your preferences.",
                "Given your background and interest in {query}, this {difficulty_level} course will help you achieve your learning goals.",
            ],
            'learning_path': [
                "To master {topic}, I suggest starting with fundamentals, then progressing to intermediate concepts, and finally tackling advanced projects.",
                "Your learning journey in {topic} should begin with basic principles, followed by hands-on practice, and conclude with real-world applications.",
                "For {topic}, the optimal path is: foundation building → skill development → practical application → advanced techniques.",
            ]
        }
    
    def generate_recommendation_explanation(self, course: Dict, user_preferences: Dict, query: str = "") -> str:
        """Generate explanation for why a course is recommended"""
        template = random.choice(self.templates['recommendation_explanation'])
        
        return template.format(
            query=query or course.get('title', 'this topic'),
            difficulty_level=user_preferences.get('preferred_difficulty', 'beginner'),
            learning_style=user_preferences.get('learning_style', 'visual')
        )
    
    def generate_learning_path(self, topic: str, user_preferences: Dict) -> str:
        """Generate a learning path for a specific topic"""
        template = random.choice(self.templates['learning_path'])
        return template.format(topic=topic)
    
    def analyze_user_query(self, query: str) -> Dict[str, Any]:
        """Analyze user query to extract intent and topics"""
        # Simple keyword-based analysis (in production, use NLP models)
        keywords = query.lower().split()
        
        # Detect programming languages
        programming_languages = ['python', 'javascript', 'java', 'react', 'django', 'node']
        detected_languages = [lang for lang in programming_languages if lang in keywords]
        
        # Detect skill level indicators
        skill_indicators = {
            'beginner': ['beginner', 'basic', 'intro', 'fundamentals', 'start'],
            'intermediate': ['intermediate', 'advanced', 'deep', 'comprehensive'],
            'advanced': ['expert', 'master', 'professional', 'advanced']
        }
        
        detected_level = 'beginner'  # default
        for level, indicators in skill_indicators.items():
            if any(indicator in keywords for indicator in indicators):
                detected_level = level
                break
        
        # Detect learning goals
        goal_keywords = {
            'career_change': ['career', 'job', 'switch', 'transition'],
            'skill_upgrade': ['improve', 'upgrade', 'enhance', 'better'],
            'project_based': ['project', 'build', 'create', 'develop'],
            'certification': ['certificate', 'certification', 'exam', 'credential']
        }
        
        detected_goals = []
        for goal, indicators in goal_keywords.items():
            if any(indicator in keywords for indicator in indicators):
                detected_goals.append(goal)
        
        return {
            'original_query': query,
            'detected_languages': detected_languages,
            'detected_level': detected_level,
            'detected_goals': detected_goals,
            'keywords': keywords
        }
    
    def generate_course_summary(self, course: Dict) -> str:
        """Generate a concise summary of a course"""
        summaries = [
            f"A {course.get('difficulty_level', 'comprehensive')} course on {course.get('title', 'this topic')} taught by {course.get('instructor', 'expert instructors')}.",
            f"Learn {course.get('title', 'essential skills')} through {course.get('learning_style', 'interactive')} methods in this {course.get('difficulty_level', 'well-structured')} course.",
            f"Master {course.get('title', 'key concepts')} with this {course.get('difficulty_level', 'detailed')} course designed for {course.get('learning_style', 'effective')} learning."
        ]
        
        return random.choice(summaries)

# Global LLM service instance
llm_service = MockLLMService()