import React, { useState } from 'react';

const RecommendPage = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleRecommend = async () => {
    const res = await fetch('http://localhost:5000/recommend', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    setResults(data.recommendations);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Find Courses Based on Your Interests</h2>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g., beginner machine learning"
        className="border p-2 mb-4 w-full"
      />
      <button onClick={handleRecommend} className="bg-blue-500 text-white px-4 py-2 rounded">
        Recommend
      </button>

      <ul className="mt-4 list-disc pl-6">
        {results.map((course, idx) => (
          <li key={idx}>
            <strong>{course.title}</strong>: {course.description}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecommendPage;
