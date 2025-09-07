
import React from 'react';
import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  course: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Supun Dayas',
    role: 'Data Scientist at Tech Co',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    content: 'The AI recommendations were spot on! I was trying to transition into data science, and the learning path LearnSmartly created for me was perfect. It filled my knowledge gaps and helped me land my dream job.',
    rating: 5,
    course: 'Data Science Career Path',
  },
  {
    id: 2,
    name: 'Michael perera',
    role: 'Web Developer',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    content: 'I was overwhelmed by the number of web development courses out there. LearnSmartly analyzed my skill level and learning style, then recommended exactly what I needed. The personalization is incredible!',
    rating: 5,
    course: 'Full-Stack JavaScript',
  },
  {
    id: 3,
    name: 'Chathuri Subhasinhe',
    role: 'UI/UX Designer',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    content: 'As someone with a busy schedule, I needed efficient learning recommendations. The platform understood my time constraints and suggested courses that fit perfectly into my lifestyle while maximizing my skill development.',
    rating: 4,
    course: 'UI/UX Design Fundamentals',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4">What Our Learners Say</h2>
          <p className="text-xl text-gray-600">
            Join thousands who have transformed their learning journey with our AI recommendations
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6 h-full flex flex-col card-hover">
              <div className="flex items-start mb-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-4 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < testimonial.rating ? "fill-current" : "text-gray-300"} 
                  />
                ))}
              </div>
              
              <p className="text-gray-700 mb-4 flex-grow">{testimonial.content}</p>
              
              <div className="bg-gray-100 px-3 py-1.5 rounded-full text-sm text-gray-700 self-start">
                {testimonial.course}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
