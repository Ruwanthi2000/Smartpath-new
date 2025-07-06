import csv
import google.generativeai as genai
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

# Gemini API Key එක දාන්න
genai.configure(api_key="YOUR_GEMINI_API_KEY_HERE")

def load_courses(file_path):
    courses = []
    with open(file_path, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            title = row.get('title', '')
            description = row.get('description', '')
            courses.append({'title': title, 'description': description})
    return courses

def get_embedding(text):
    model = genai.GenerativeModel("embedding-001")
    response = model.embed_content(content=text, task_type="retrieval_document")
    return response["embedding"]

def recommend_courses(user_query, courses, top_n=5):
    query_emb = get_embedding(user_query)
    course_embeddings = [get_embedding(course['description']) for course in courses]
    
    similarities = cosine_similarity([query_emb], course_embeddings)[0]
    ranked_courses = sorted(zip(courses, similarities), key=lambda x: x[1], reverse=True)
    
    return [c[0] for c in ranked_courses[:top_n]]

if __name__ == "__main__":
    data_path = "data.csv"  # CSV path
    courses = load_courses(data_path)

    query = input("Enter your learning interest: ")
    results = recommend_courses(query, courses)

    print("\nTop Recommended Courses:\n")
    for idx, course in enumerate(results, 1):
        print(f"{idx}. {course['title']} - {course['description']}")
