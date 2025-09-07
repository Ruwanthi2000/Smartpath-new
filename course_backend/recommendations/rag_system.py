import os
import json
import numpy as np
from typing import List, Dict, Any
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from courses.models import Course

class SimpleRAGSystem:
    """
    Simple RAG (Retrieval-Augmented Generation) system for course recommendations
    """
    
    def __init__(self):
        self.vectorizer = TfidfVectorizer(
            max_features=1000,
            stop_words='english',
            ngram_range=(1, 2)
        )
        self.course_vectors = None
        self.courses_data = []
        self.is_fitted = False
    
    def prepare_course_data(self):
        """Prepare course data for vectorization"""
        courses = Course.objects.all()
        self.courses_data = []
        
        for course in courses:
            # Combine course information into searchable text
            course_text = f"{course.title} {course.description} {course.instructor}"
            if course.categories.exists():
                categories = " ".join([cat.name for cat in course.categories.all()])
                course_text += f" {categories}"
            
            self.courses_data.append({
                'id': course.id,
                'title': course.title,
                'description': course.description,
                'instructor': course.instructor,
                'difficulty_level': course.difficulty_level,
                'learning_style': course.learning_style,
                'price': float(course.price),
                'rating': course.rating,
                'text': course_text,
                'course_obj': course
            })
    
    def fit(self):
        """Fit the vectorizer on course data"""
        self.prepare_course_data()
        
        if not self.courses_data:
            return
        
        # Extract text for vectorization
        course_texts = [course['text'] for course in self.courses_data]
        
        # Fit and transform
        self.course_vectors = self.vectorizer.fit_transform(course_texts)
        self.is_fitted = True
    
    def search_courses(self, query: str, top_k: int = 10) -> List[Dict]:
        """Search for relevant courses based on query"""
        if not self.is_fitted:
            self.fit()
        
        if not self.courses_data:
            return []
        
        # Vectorize the query
        query_vector = self.vectorizer.transform([query])
        
        # Calculate similarities
        similarities = cosine_similarity(query_vector, self.course_vectors).flatten()
        
        # Get top-k most similar courses
        top_indices = np.argsort(similarities)[::-1][:top_k]
        
        results = []
        for idx in top_indices:
            if similarities[idx] > 0.1:  # Minimum similarity threshold
                course_data = self.courses_data[idx].copy()
                course_data['similarity_score'] = float(similarities[idx])
                results.append(course_data)
        
        return results
    
    def get_personalized_recommendations(self, user_preferences: Dict, query: str = "", top_k: int = 10) -> List[Dict]:
        """Get personalized recommendations based on user preferences"""
        # Start with search results if query provided
        if query:
            candidates = self.search_courses(query, top_k * 2)
        else:
            candidates = self.courses_data.copy()
        
        # Apply preference-based filtering and scoring
        scored_courses = []
        
        for course in candidates:
            score = course.get('similarity_score', 0.5)  # Base score
            
            # Difficulty preference matching
            if course['difficulty_level'] == user_preferences.get('preferred_difficulty'):
                score += 0.3
            
            # Learning style preference matching
            if course['learning_style'] == user_preferences.get('learning_style'):
                score += 0.2
            
            # Budget consideration
            budget_range = user_preferences.get('budget_range', 'free')
            course_price = course['price']
            
            if budget_range == 'free' and course_price == 0:
                score += 0.2
            elif budget_range == '0-50' and 0 <= course_price <= 50:
                score += 0.2
            elif budget_range == '51-100' and 51 <= course_price <= 100:
                score += 0.2
            elif budget_range == '101-200' and 101 <= course_price <= 200:
                score += 0.2
            elif budget_range == '200+' and course_price > 200:
                score += 0.2
            
            # Rating boost
            if course['rating'] >= 4.5:
                score += 0.1
            elif course['rating'] >= 4.0:
                score += 0.05
            
            course['final_score'] = score
            scored_courses.append(course)
        
        # Sort by final score and return top-k
        scored_courses.sort(key=lambda x: x['final_score'], reverse=True)
        return scored_courses[:top_k]

# Global RAG system instance
rag_system = SimpleRAGSystem()
