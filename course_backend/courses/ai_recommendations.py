import openai
import json
import os
import logging
from typing import List, Dict, Any
from django.conf import settings

# Set OpenAI API key
openai.api_key = getattr(settings, 'OPENAI_API_KEY', os.getenv('OPENAI_API_KEY', 'your-openai-key-here'))

# Set up logging
logger = logging.getLogger(__name__)

class AIRecommendationEngine:
    """
    AI-powered course recommendation engine using OpenAI GPT and RAG
    """
    
    def __init__(self):
        self.skill_categories = {
            'programming_skills': 'Programming and Software Development',
            'data_analysis': 'Data Analysis and Statistics',
            'web_development': 'Web Development and Frontend/Backend',
            'mobile_development': 'Mobile App Development',
            'machine_learning': 'Machine Learning and AI',
            'project_management': 'Project Management and Leadership',
            'digital_marketing': 'Digital Marketing and SEO',
            'business_analysis': 'Business Analysis and Strategy',
            'graphic_design': 'Graphic Design and Visual Arts',
            'video_editing': 'Video Editing and Production',
            'english_proficiency': 'English Language and Communication'
        }
    
    def analyze_skill_assessment(self, assessment_data: Dict[str, int]) -> Dict[str, Any]:
        """
        Analyze user skill assessment using AI
        """
        try:
            # Create skill profile
            skill_profile = self._create_skill_profile(assessment_data)
            
            # Generate AI analysis
            ai_analysis = self._get_ai_analysis(skill_profile)
            
            # Get course recommendations
            recommendations = self._get_course_recommendations(skill_profile, ai_analysis)
            
            return {
                'skill_profile': skill_profile,
                'ai_analysis': ai_analysis,
                'recommendations': recommendations,
                'success': True
            }
            
        except Exception as e:
            return {
                'error': str(e),
                'success': False
            }
    
    def _create_skill_profile(self, assessment_data: Dict[str, int]) -> Dict[str, Any]:
        """
        Create detailed skill profile from assessment data
        """
        profile = {
            'skills': {},
            'strengths': [],
            'areas_for_improvement': [],
            'overall_level': 'beginner'
        }
        
        total_score = 0
        skill_count = 0
        
        for skill, score in assessment_data.items():
            if skill in self.skill_categories:
                skill_name = self.skill_categories[skill]
                level = self._score_to_level(score)
                
                profile['skills'][skill_name] = {
                    'score': score,
                    'level': level
                }
                
                if score >= 4:
                    profile['strengths'].append(skill_name)
                elif score <= 2:
                    profile['areas_for_improvement'].append(skill_name)
                
                total_score += score
                skill_count += 1
        
        # Calculate overall level
        if skill_count > 0:
            avg_score = total_score / skill_count
            profile['overall_level'] = self._score_to_level(avg_score)
        
        return profile
    
    def _score_to_level(self, score: float) -> str:
        """Convert numeric score to skill level"""
        if score >= 4.5:
            return 'expert'
        elif score >= 3.5:
            return 'advanced'
        elif score >= 2.5:
            return 'intermediate'
        elif score >= 1.5:
            return 'basic'
        else:
            return 'beginner'
    
    def _get_ai_analysis(self, skill_profile: Dict[str, Any]) -> str:
        """
        Get AI analysis of user's skill profile using advanced prompting
        """
        try:
            # Create detailed context for better AI analysis
            skills_summary = []
            for skill_name, skill_data in skill_profile['skills'].items():
                skills_summary.append(f"- {skill_name}: Level {skill_data['level']} (Score: {skill_data['score']}/5)")

            prompt = f"""
            As an expert learning advisor and career counselor, analyze this learner's comprehensive skill assessment:

            SKILL ASSESSMENT RESULTS:
            {chr(10).join(skills_summary)}

            PROFILE SUMMARY:
            • Overall Skill Level: {skill_profile['overall_level'].title()}
            • Key Strengths: {', '.join(skill_profile['strengths']) if skill_profile['strengths'] else 'None identified'}
            • Areas Needing Development: {', '.join(skill_profile['areas_for_improvement']) if skill_profile['areas_for_improvement'] else 'None identified'}

            ANALYSIS REQUIRED:
            1. **Current Position Assessment**: Evaluate their overall skill portfolio and market readiness
            2. **Strategic Learning Path**: Recommend a prioritized sequence of skills to develop
            3. **Career Opportunities**: Identify specific roles and industries that match their profile
            4. **Skill Gap Analysis**: Highlight critical gaps that limit career advancement
            5. **Timeline Recommendations**: Suggest realistic timeframes for skill development

            Provide a comprehensive but concise analysis (300-400 words) that will help guide their course selection and career development.
            """

            response = openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[
                    {
                        "role": "system",
                        "content": "You are a senior learning advisor with 15+ years of experience in career development, skill assessment, and educational technology. You specialize in creating personalized learning paths that align with market demands and individual career goals."
                    },
                    {"role": "user", "content": prompt}
                ],
                max_tokens=600,
                temperature=0.7,
                presence_penalty=0.1,
                frequency_penalty=0.1
            )

            analysis = response.choices[0].message.content.strip()
            logger.info(f"AI analysis generated successfully for skill profile")
            return analysis

        except Exception as e:
            logger.error(f"AI analysis failed: {str(e)}")
            # Provide intelligent fallback based on skill profile
            fallback_analysis = self._generate_fallback_analysis(skill_profile)
            return fallback_analysis
    
    def _get_course_recommendations(self, skill_profile: Dict[str, Any], ai_analysis: str) -> List[Dict[str, Any]]:
        """
        Get course recommendations based on skill profile
        """
        # Import here to avoid circular imports
        from .external_api_service import ExternalCourseAPIService
        
        api_service = ExternalCourseAPIService()
        
        # Get all courses
        all_courses = []
        all_courses.extend(api_service.fetch_coursera_courses())
        all_courses.extend(api_service.fetch_udemy_courses())
        all_courses.extend(api_service.fetch_edx_courses())
        
        # Score and rank courses
        scored_courses = []
        
        for course in all_courses:
            score = self._calculate_course_match_score(course, skill_profile)
            if score > 0:
                course_with_score = course.copy()
                course_with_score['match_score'] = score
                course_with_score['match_percentage'] = min(int(score * 20), 100)  # Convert to percentage
                course_with_score['match_reason'] = self._generate_match_reason(course, skill_profile)
                scored_courses.append(course_with_score)
        
        # Sort by match score and return top recommendations
        scored_courses.sort(key=lambda x: x['match_score'], reverse=True)
        
        return scored_courses[:20]  # Return top 20 recommendations
    
    def _calculate_course_match_score(self, course: Dict[str, Any], skill_profile: Dict[str, Any]) -> float:
        """
        Calculate how well a course matches the user's skill profile
        """
        score = 0.0
        
        # Check course skills against user's areas for improvement
        course_skills = [skill.lower() for skill in course.get('skills', [])]
        
        # Higher score for courses that address areas for improvement
        for area in skill_profile['areas_for_improvement']:
            for course_skill in course_skills:
                if any(keyword in course_skill for keyword in area.lower().split()):
                    score += 2.0
        
        # Medium score for courses that build on strengths
        for strength in skill_profile['strengths']:
            for course_skill in course_skills:
                if any(keyword in course_skill for keyword in strength.lower().split()):
                    score += 1.0
        
        # Adjust score based on course level vs user level
        course_level = course.get('level', 'beginner').lower()
        user_level = skill_profile['overall_level']
        
        if course_level == user_level:
            score += 1.5
        elif (course_level == 'intermediate' and user_level == 'beginner') or \
             (course_level == 'advanced' and user_level == 'intermediate'):
            score += 1.0  # Good progression
        elif course_level == 'beginner' and user_level in ['intermediate', 'advanced']:
            score -= 0.5  # Too basic
        
        # Bonus for highly rated courses
        rating = course.get('rating', 0)
        if rating >= 4.5:
            score += 0.5
        elif rating >= 4.0:
            score += 0.3
        
        return score
    
    def _generate_match_reason(self, course: Dict[str, Any], skill_profile: Dict[str, Any]) -> str:
        """
        Generate explanation for why this course matches the user
        """
        reasons = []
        
        course_skills = [skill.lower() for skill in course.get('skills', [])]
        
        # Check for improvement areas
        for area in skill_profile['areas_for_improvement']:
            for course_skill in course_skills:
                if any(keyword in course_skill for keyword in area.lower().split()):
                    reasons.append(f"Addresses your {area} skills")
                    break
        
        # Check for strengths
        for strength in skill_profile['strengths']:
            for course_skill in course_skills:
                if any(keyword in course_skill for keyword in strength.lower().split()):
                    reasons.append(f"Builds on your {strength} expertise")
                    break
        
        # Level matching
        course_level = course.get('level', 'beginner').lower()
        user_level = skill_profile['overall_level']
        
        if course_level == user_level:
            reasons.append(f"Perfect match for your {user_level} level")
        elif (course_level == 'intermediate' and user_level == 'beginner'):
            reasons.append("Good next step to advance your skills")
        
        # High rating
        rating = course.get('rating', 0)
        if rating >= 4.5:
            reasons.append(f"Highly rated ({rating}/5.0)")
        
        return "; ".join(reasons[:2]) if reasons else "Recommended based on your profile"

    def _generate_fallback_analysis(self, skill_profile: Dict[str, Any]) -> str:
        """
        Generate intelligent fallback analysis when AI is unavailable
        """
        analysis_parts = []

        # Current position assessment
        overall_level = skill_profile['overall_level']
        analysis_parts.append(f"**Current Assessment**: You're at a {overall_level} level overall.")

        # Strengths analysis
        if skill_profile['strengths']:
            strengths_text = ', '.join(skill_profile['strengths'])
            analysis_parts.append(f"**Key Strengths**: Your strongest areas are {strengths_text}. These provide a solid foundation for career advancement.")

        # Areas for improvement
        if skill_profile['areas_for_improvement']:
            improvement_text = ', '.join(skill_profile['areas_for_improvement'])
            analysis_parts.append(f"**Development Areas**: Focus on improving {improvement_text} to unlock new opportunities.")

        # Learning path recommendations
        if overall_level in ['beginner', 'basic']:
            analysis_parts.append("**Recommended Path**: Start with foundational courses in your areas of interest, then progress to intermediate-level skills.")
        elif overall_level == 'intermediate':
            analysis_parts.append("**Recommended Path**: Focus on specialization and advanced techniques in your strongest areas while addressing skill gaps.")
        else:
            analysis_parts.append("**Recommended Path**: Consider leadership, advanced specialization, or emerging technology courses to stay competitive.")

        # Career opportunities
        career_suggestions = {
            'Programming and Software Development': 'Software Developer, Full-Stack Engineer, DevOps Engineer',
            'Data Analysis and Statistics': 'Data Analyst, Business Intelligence Analyst, Data Scientist',
            'Web Development and Frontend/Backend': 'Frontend Developer, Backend Developer, Web Designer',
            'Digital Marketing and SEO': 'Digital Marketing Specialist, SEO Analyst, Content Marketing Manager',
            'Project Management and Leadership': 'Project Manager, Scrum Master, Team Lead'
        }

        relevant_careers = []
        for strength in skill_profile['strengths']:
            if strength in career_suggestions:
                relevant_careers.extend(career_suggestions[strength].split(', '))

        if relevant_careers:
            unique_careers = list(set(relevant_careers))[:3]  # Top 3 unique careers
            analysis_parts.append(f"**Career Opportunities**: Consider roles like {', '.join(unique_careers)}.")

        return " ".join(analysis_parts)

    def _enhanced_course_matching(self, course: Dict[str, Any], skill_profile: Dict[str, Any]) -> Dict[str, Any]:
        """
        Enhanced RAG-based course matching with semantic analysis
        """
        # Get base match score
        base_score = self._calculate_course_match_score(course, skill_profile)

        # Enhanced semantic matching
        semantic_score = self._calculate_semantic_match(course, skill_profile)

        # Combine scores with weights
        final_score = (base_score * 0.7) + (semantic_score * 0.3)

        return {
            'base_score': base_score,
            'semantic_score': semantic_score,
            'final_score': final_score,
            'match_percentage': min(int(final_score * 20), 100)
        }

    def _calculate_semantic_match(self, course: Dict[str, Any], skill_profile: Dict[str, Any]) -> float:
        """
        Calculate semantic similarity between course content and user needs
        """
        score = 0.0

        # Course description analysis
        course_desc = course.get('description', '').lower()
        course_title = course.get('title', '').lower()
        course_skills = [skill.lower() for skill in course.get('skills', [])]

        # Semantic keywords for different skill areas
        skill_keywords = {
            'programming': ['code', 'programming', 'software', 'development', 'algorithm', 'coding'],
            'data': ['data', 'analytics', 'statistics', 'analysis', 'visualization', 'insights'],
            'web': ['web', 'frontend', 'backend', 'html', 'css', 'javascript', 'react', 'vue'],
            'mobile': ['mobile', 'app', 'ios', 'android', 'flutter', 'react native'],
            'ai': ['machine learning', 'ai', 'artificial intelligence', 'deep learning', 'neural'],
            'business': ['business', 'management', 'strategy', 'leadership', 'project'],
            'marketing': ['marketing', 'seo', 'social media', 'advertising', 'content'],
            'design': ['design', 'ui', 'ux', 'graphic', 'visual', 'creative']
        }

        # Check semantic matches
        for area in skill_profile['areas_for_improvement']:
            area_lower = area.lower()
            for skill_category, keywords in skill_keywords.items():
                if skill_category in area_lower:
                    for keyword in keywords:
                        if keyword in course_desc or keyword in course_title or any(keyword in skill for skill in course_skills):
                            score += 0.5

        # Bonus for exact skill matches
        for skill in course_skills:
            for improvement_area in skill_profile['areas_for_improvement']:
                if any(word in skill for word in improvement_area.lower().split()):
                    score += 1.0

        return min(score, 5.0)  # Cap at 5.0
