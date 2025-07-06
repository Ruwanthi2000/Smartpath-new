
import React from 'react';
import { Check, UserCircle, LightbulbIcon, BookOpen, Award } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <UserCircle className="h-10 w-10 text-brand-blue" />,
      title: 'Create Your Profile',
      description: 'Tell us about your goals, interests, current skills, and learning preferences.',
    },
    {
      icon: <LightbulbIcon className="h-10 w-10 text-brand-teal" />,
      title: 'AI Analysis',
      description: 'Our intelligent AI analyzes your profile to understand your unique learning needs.',
    },
    {
      icon: <BookOpen className="h-10 w-10 text-brand-purple" />,
      title: 'Custom Recommendations',
      description: 'Receive personalized course suggestions and learning paths designed just for you.',
    },
    {
      icon: <Award className="h-10 w-10 text-green-500" />,
      title: 'Learn & Achieve',
      description: 'Follow your personalized path, track your progress, and reach your learning goals.',
    },
  ];

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4">How LearnSmartly Works</h2>
          <p className="text-xl text-gray-600">
            Our AI-powered platform matches you with the perfect courses in just four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line between steps */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gray-200 -z-10" style={{ width: 'calc(100% - 3rem)', marginLeft: '1.5rem' }}></div>
              )}
              
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gray-50 border border-gray-100 mb-6 relative">
                  {step.icon}
                  <div className="absolute -top-2 -right-2 bg-white rounded-full border border-gray-200 w-6 h-6 flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">{index + 1}</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 border border-gray-100 rounded-xl p-8 max-w-3xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">Why our AI recommendation system stands out:</h3>
          <ul className="space-y-3">
            {[
              'Analyzes over 50,000+ courses from top platforms',
              'Considers your learning style and preferences',
              'Adapts recommendations as you learn',
              'Suggests complementary courses to build well-rounded skills',
              'Personalizes learning paths based on your career goals',
            ].map((item, index) => (
              <li key={index} className="flex items-start">
                <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
