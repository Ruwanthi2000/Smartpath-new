
import React from 'react';
import { Link } from 'react-router-dom';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Users, 
  Target, 
  CheckCircle2, 
  ArrowRight,
  Brain,
  Globe,
  Award,
  TrendingUp,
  Heart,
  Lightbulb
} from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'Tharanga Pradeep',
      role: 'Co-Founder & CEO',
      image: 'https://randomuser.me/api/portraits/men/69.jpg',
      bio: 'Former Education Technology Director with a passion for making quality education accessible to everyone.',
    },
    {
      name: 'Wathsala Dasanayaka',
      role: 'Co-Founder & CTO',
      image: 'https://randomuser.me/api/portraits/women/43.jpg',
      bio: 'AI researcher with a Ph.D. in Machine Learning and 10+ years of experience in educational technology.',
    },
    {
      name: 'Thisara Dasanayaka',
      role: 'Head of Product',
      image: 'https://randomuser.me/api/portraits/men/77.jpg',
      bio: 'Product leader with experience at top EdTech companies, passionate about user-centered design.',
    },
    {
      name: 'Ruwanthi Wathsala',
      role: 'Head of AI Research',
      image: 'https://randomuser.me/api/portraits/women/79.jpg',
      bio: 'PhD in Computer Science, specializing in recommendation systems and natural language processing.',
    },
    {
      name: 'Madhava Edirisinghe',
      role: 'Head of Engineering',
      image: 'https://randomuser.me/api/portraits/men/67.jpg',
      bio: 'Full-stack engineer with 15+ years building scalable educational platforms.',
    },
    {
      name: 'Kalani Mendis',
      role: 'Head of Design',
      image: 'https://randomuser.me/api/portraits/women/26.jpg',
      bio: 'UX designer focused on creating intuitive learning experiences that delight users.',
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Our Mission Is To Transform Learning Through AI
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                We're building a future where everyone can access personalized education that aligns perfectly with their goals, learning style, and schedule.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/how-it-works">
                  <Button className="bg-brand-blue hover:bg-brand-blue/90 w-full sm:w-auto">
                    Learn How It Works
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="w-full sm:w-auto">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Our team" 
                className="rounded-xl shadow-xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-lg shadow-lg">
                <p className="font-medium">Founded in 2023</p>
                <p className="text-sm text-gray-600">Kurunegala, Sri Lanka</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-brand-blue mb-2">100K+</p>
                <p className="text-gray-600">Active Learners</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-brand-purple mb-2">10K+</p>
                <p className="text-gray-600">Courses Available</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-brand-teal mb-2">95%</p>
                <p className="text-gray-600">Satisfaction Rate</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-green-600 mb-2">50+</p>
                <p className="text-gray-600">Countries Served</p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-xl text-gray-600">
                How we're revolutionizing online learning with AI
              </p>
            </div>
            
            <div className="space-y-12">
              <div className="grid md:grid-cols-6 gap-8 items-center">
                <div className="md:col-span-1 flex justify-center">
                  <div className="bg-white border border-gray-200 rounded-full w-16 h-16 flex items-center justify-center font-bold text-brand-blue text-2xl shadow-sm">
                    2023
                  </div>
                </div>
                <div className="md:col-span-5">
                  <h3 className="text-xl font-bold mb-2">The Beginning</h3>
                  <p className="text-gray-600">
                    Our founders, Tharanga Pradeep and Wathsala Dasanayaka, both experienced the challenges of finding the right courses for their career transitions. They saw a gap in the market: despite thousands of available courses, people struggled to find the ones that matched their goals and learning styles.
                  </p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-6 gap-8 items-center">
                <div className="md:col-span-1 flex justify-center">
                  <div className="bg-white border border-gray-200 rounded-full w-16 h-16 flex items-center justify-center font-bold text-brand-teal text-2xl shadow-sm">
                    2023
                  </div>
                </div>
                <div className="md:col-span-5">
                  <h3 className="text-xl font-bold mb-2">AI Development</h3>
                  <p className="text-gray-600">
                    Working with top AI researchers and education experts, we developed our proprietary learning recommendation algorithm. After months of development and testing, our system could accurately predict which courses would lead to successful outcomes based on learner profiles.
                  </p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-6 gap-8 items-center">
                <div className="md:col-span-1 flex justify-center">
                  <div className="bg-white border border-gray-200 rounded-full w-16 h-16 flex items-center justify-center font-bold text-green-500 text-2xl shadow-sm">
                    Now
                  </div>
                </div>
                <div className="md:col-span-5">
                  <h3 className="text-xl font-bold mb-2">Today & Future</h3>
                  <p className="text-gray-600">
                    Today, LearnSmartly is growing rapidly. We're expanding our AI capabilities, adding new platform integrations, and building features to enhance the personalized learning experience. Our vision is to become the universal gateway to personalized education for everyone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-xl text-gray-600">
                The passionate people behind LearnSmartly
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden border hover:shadow-lg transition-shadow">
                  <div className="h-64 overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl mb-1">{member.name}</h3>
                    <p className="text-brand-blue mb-3">{member.role}</p>
                    <p className="text-gray-600">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Our Values */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-gray-600">
                The principles that guide everything we do
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <h3 className="font-bold text-xl mb-4 flex items-center">
                  <div className="bg-brand-blue/10 p-2 rounded-lg mr-3">
                    <Users className="text-brand-blue h-5 w-5" />
                  </div>
                  Learner-Centered
                </h3>
                <p className="text-gray-600">
                  We believe that education should adapt to the learner, not the other way around. Every feature we build focuses on improving the learning experience.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <h3 className="font-bold text-xl mb-4 flex items-center">
                  <div className="bg-brand-teal/10 p-2 rounded-lg mr-3">
                    <Brain className="text-brand-teal h-5 w-5" />
                  </div>
                  AI-Powered
                </h3>
                <p className="text-gray-600">
                  We harness the power of artificial intelligence to provide personalized, data-driven recommendations that help learners achieve their goals faster.
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <h3 className="font-bold text-xl mb-4 flex items-center">
                  <div className="bg-brand-purple/10 p-2 rounded-lg mr-3">
                    <CheckCircle2 className="text-brand-purple h-5 w-5" />
                  </div>
                  Quality
                </h3>
                <p className="text-gray-600">
                  We only recommend high-quality courses that meet our rigorous standards. Our AI continuously evaluates course content and outcomes.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Join Us CTA */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl bg-gradient-to-r from-brand-blue via-brand-teal to-brand-purple rounded-2xl p-12 text-white">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
              <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                Whether you're looking to advance your career, develop new skills, or just learn for fun, we're here to help you find your perfect learning path.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link to="/signup">
                  <Button size="lg" className="bg-white text-brand-blue hover:bg-gray-100 w-full sm:w-auto">
                    Sign Up Free
                    <ArrowRight size={18} className="ml-2" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-blue w-full sm:w-auto">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
