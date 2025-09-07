
import React from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, BookOpen, Gauge, Sparkles, BarChart, Target, RotateCw, Share2, UserPlus, ClipboardList, CheckCircle } from 'lucide-react';

const HowItWorksPage = () => {
  const steps = [
    {
      icon: <UserPlus className="h-12 w-12 text-blue-600" />,
      title: "1. Sign Up & Create Profile",
      description: "Create your account and set up your learning profile with basic information about your goals and interests.",
      details: [
        "Quick registration process",
        "Set learning goals and preferences",
        "Choose your areas of interest",
        "Optional: Add current experience level"
      ]
    },
    {
      icon: <ClipboardList className="h-12 w-12 text-green-600" />,
      title: "2. Take Skill Assessment",
      description: "Complete our comprehensive AI-powered skill assessment to identify your current abilities and knowledge gaps.",
      details: [
        "11 different skill categories",
        "Multiple choice and scenario-based questions",
        "Adaptive questioning based on your responses",
        "Takes 10-15 minutes to complete"
      ]
    },
    {
      icon: <BrainCircuit className="h-12 w-12 text-purple-600" />,
      title: "3. AI Analysis & Processing",
      description: "Our advanced AI system analyzes your responses using RAG and LLM technology to understand your learning needs.",
      details: [
        "RAG (Retrieval-Augmented Generation) processing",
        "OpenAI GPT analysis of your skill gaps",
        "Matching with relevant course database",
        "Personalized learning path generation"
      ]
    },
    {
      icon: <Target className="h-12 w-12 text-yellow-600" />,
      title: "4. Get Personalized Recommendations",
      description: "Receive tailored course recommendations from top platforms like Coursera, Udemy, and edX based on your assessment.",
      details: [
        "Courses matched to your skill level",
        "Recommendations from 100+ courses",
        "Match percentages and reasoning",
        "Multiple difficulty levels available"
      ]
    },
    {
      icon: <RotateCw className="h-12 w-12 text-red-600" />,
      title: "5. Start Learning & Track Progress",
      description: "Begin your learning journey with recommended courses and track your progress as you develop new skills.",
      details: [
        "Direct links to course platforms",
        "Progress tracking dashboard",
        "Skill improvement monitoring",
        "Continuous recommendations updates"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="container mx-auto text-center max-w-4xl">
            <div className="flex justify-center items-center mb-6">
              <Sparkles className="h-16 w-16 text-brand-blue mr-4" />
              <BookOpen className="h-16 w-16 text-brand-purple" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">
              How LearnSmartly Works
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Discover how our AI-powered platform transforms your learning journey with personalized
              course recommendations and intelligent skill assessment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/signup">
                <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 w-full sm:w-auto">
                  Get Started
                  <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
              <Link to="/courses">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Browse Courses
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Step-by-Step Process */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Your Learning Journey in 5 Simple Steps
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                From assessment to achievement - here's how we help you find and master the perfect courses
              </p>
            </div>

            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center border-2 border-gray-200">
                      {step.icon}
                    </div>
                  </div>

                  <div className="flex-1 text-center lg:text-left">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-lg text-gray-600 mb-6">
                      {step.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block">
                      <ArrowRight className="h-8 w-8 text-gray-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
              Powered by Advanced AI Technology
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="p-6 rounded-lg bg-blue-50">
                <BrainCircuit className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">RAG Technology</h3>
                <p className="text-gray-600">
                  Retrieval-Augmented Generation processes your assessment and matches it with our knowledge base.
                </p>
              </div>

              <div className="p-6 rounded-lg bg-purple-50">
                <Sparkles className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">OpenAI GPT</h3>
                <p className="text-gray-600">
                  Large Language Models analyze your skills and generate personalized learning recommendations.
                </p>
              </div>

              <div className="p-6 rounded-lg bg-green-50">
                <Target className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Smart Matching</h3>
                <p className="text-gray-600">
                  Advanced algorithms match you with the most suitable courses based on your unique profile.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Course Statistics */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-12">Course Database</h2>
            
            <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
              <div>
                <div className="bg-brand-blue/10 p-3 rounded-lg inline-block mb-4">
                  <BrainCircuit className="text-brand-blue h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">1. Smart Profile Creation</h3>
                <p className="text-gray-600 mb-6">
                  When you sign up, our AI guides you through a comprehensive profile setup. Instead of overwhelming questionnaires, we use intelligent prompts to understand:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="bg-green-500/10 p-1 rounded-full mr-3 mt-1">
                      <Target className="text-green-500 h-4 w-4" />
                    </div>
                    <span>Your career aspirations and learning goals</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-500/10 p-1 rounded-full mr-3 mt-1">
                      <Gauge className="text-green-500 h-4 w-4" />
                    </div>
                    <span>Your current skill level and knowledge gaps</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-green-500/10 p-1 rounded-full mr-3 mt-1">
                      <BookOpen className="text-green-500 h-4 w-4" />
                    </div>
                    <span>Your preferred learning style and schedule</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Profile Creation" 
                  className="w-full h-64 object-cover object-center"
                />
                <div className="p-6 bg-white">
                  <div className="bg-gray-100 rounded-lg p-4">
                    <h4 className="font-medium mb-2">Profile Analysis Complete</h4>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Goals identified</span>
                      <span>98%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1 mb-3">
                      <div className="bg-brand-blue h-1.5 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Skills mapped</span>
                      <span>92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1 mb-3">
                      <div className="bg-brand-teal h-1.5 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>Learning style analyzed</span>
                      <span>94%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                      <div className="bg-brand-purple h-1.5 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
              <div className="order-2 md:order-1">
                <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                  <div className="p-6 border-b">
                    <h4 className="font-semibold text-lg">Course Recommendations</h4>
                    <p className="text-sm text-gray-500">Based on your profile and goals</p>
                  </div>
                  <div className="divide-y">
                    {[
                      { title: 'Machine Learning Fundamentals', match: '98%', category: 'AI & ML' },
                      { title: 'Data Science for Beginners', match: '95%', category: 'Data Science' },
                      { title: 'Python Programming Advanced', match: '87%', category: 'Programming' },
                    ].map((course, i) => (
                      <div key={i} className="p-4 flex items-center justify-between">
                        <div>
                          <h5 className="font-medium">{course.title}</h5>
                          <span className="text-sm text-gray-500">{course.category}</span>
                        </div>
                        <div className="bg-brand-purple/10 text-brand-purple font-medium text-sm px-3 py-1 rounded-full">
                          {course.match} Match
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="bg-brand-teal/10 p-3 rounded-lg inline-block mb-4">
                  <Sparkles className="text-brand-teal h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">2. AI Course Matching</h3>
                <p className="text-gray-600 mb-6">
                  Our proprietary algorithm analyzes over 50,000 courses from top platforms to find the perfect matches for you:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="bg-brand-teal/10 p-1 rounded-full mr-3 mt-1">
                      <Target className="text-brand-teal h-4 w-4" />
                    </div>
                    <span>Considers content, difficulty, teaching style, and outcomes</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-teal/10 p-1 rounded-full mr-3 mt-1">
                      <BarChart className="text-brand-teal h-4 w-4" />
                    </div>
                    <span>Ranks courses based on your specific goals and learning preferences</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-teal/10 p-1 rounded-full mr-3 mt-1">
                      <Share2 className="text-brand-teal h-4 w-4" />
                    </div>
                    <span>Identifies complementary courses for well-rounded skill development</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="bg-brand-purple/10 p-3 rounded-lg inline-block mb-4">
                  <RotateCw className="text-brand-purple h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">3. Continuous Learning Optimization</h3>
                <p className="text-gray-600 mb-6">
                  Our AI doesn't stop after initial recommendations. It continuously adapts to your progress:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="bg-brand-purple/10 p-1 rounded-full mr-3 mt-1">
                      <Gauge className="text-brand-purple h-4 w-4" />
                    </div>
                    <span>Tracks your progress and adjusts recommendations accordingly</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-purple/10 p-1 rounded-full mr-3 mt-1">
                      <BrainCircuit className="text-brand-purple h-4 w-4" />
                    </div>
                    <span>Identifies when you're ready for more advanced content</span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-brand-purple/10 p-1 rounded-full mr-3 mt-1">
                      <Target className="text-brand-purple h-4 w-4" />
                    </div>
                    <span>Suggests new skills to develop based on emerging industry trends</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Learning Optimization" 
                  className="w-full h-64 object-cover object-center"
                />
                <div className="p-6">
                  <h4 className="font-medium mb-3">Your Learning Progress</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Data Analysis</span>
                        <span>78% Complete</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Machine Learning Basics</span>
                        <span>45% Complete</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-brand-blue h-2 rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Neural Networks</span>
                        <span>12% Complete</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-brand-purple h-2 rounded-full" style={{ width: '12%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* AI Technology Section */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-6">Our AI Technology</h2>
            <p className="text-xl text-gray-600 mb-12">
              LearnSmartly is powered by state-of-the-art machine learning algorithms designed specifically for educational content analysis and personalization.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-brand-blue/10 p-3 rounded-full w-14 h-14 mx-auto mb-4 flex items-center justify-center">
                  <BrainCircuit className="text-brand-blue h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Neural Networks</h3>
                <p className="text-gray-600 text-sm">
                  Deep learning models that understand complex relationships between skills, interests, and career paths.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-brand-teal/10 p-3 rounded-full w-14 h-14 mx-auto mb-4 flex items-center justify-center">
                  <BarChart className="text-brand-teal h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Analytics Engine</h3>
                <p className="text-gray-600 text-sm">
                  Advanced analytics that process learning patterns to continuously optimize recommendations.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <div className="bg-brand-purple/10 p-3 rounded-full w-14 h-14 mx-auto mb-4 flex items-center justify-center">
                  <Sparkles className="text-brand-purple h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Pattern Recognition</h3>
                <p className="text-gray-600 text-sm">
                  Algorithms that identify patterns in successful learning paths tailored to different career goals.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Experience the Future of Learning?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Join thousands of learners who have discovered their ideal learning path with LearnSmartly.
            </p>
            <Link to="/signup">
              <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90">
                Get Started for Free
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HowItWorksPage;
