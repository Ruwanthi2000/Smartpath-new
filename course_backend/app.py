from flask import Flask, request, jsonify
from recommend import load_courses, recommend_courses

app = Flask(__name__)

# CSV file  using course list load once
courses = load_courses('data.csv')

@app.route('/recommend', methods=['POST'])
def recommend():
    data = request.get_json()
    query = data.get('query', '')
    if not query:
        return jsonify({"error": "Query not provided"}), 400
    recommended = recommend_courses(query, courses)
    return jsonify({"recommendations": recommended})

if __name__ == "__main__":
    app.run(port=5000, debug=True)
