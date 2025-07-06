
import React from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, GraduationCap, Globe, Users, Trophy, Clock, CheckCircle2 } from 'lucide-react';

const About = () => {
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
                <p className="text-sm text-gray-600">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Stats */}
        <section className="py-16 px-4">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-brand-blue/10 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Users className="text-brand-blue h-8 w-8" />
                </div>
                <div className="text-4xl font-bold mb-2">10k+</div>
                <p className="text-gray-600">Active Learners</p>
              </div>
              
              <div className="text-center">
                <div className="bg-brand-teal/10 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <GraduationCap className="text-brand-teal h-8 w-8" />
                </div>
                <div className="text-4xl font-bold mb-2">50k+</div>
                <p className="text-gray-600">Courses Analyzed</p>
              </div>
              
              <div className="text-center">
                <div className="bg-brand-purple/10 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Globe className="text-brand-purple h-8 w-8" />
                </div>
                <div className="text-4xl font-bold mb-2">15+</div>
                <p className="text-gray-600">Partner Platforms</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-500/10 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Trophy className="text-green-500 h-8 w-8" />
                </div>
                <div className="text-4xl font-bold mb-2">92%</div>
                <p className="text-gray-600">Satisfaction Rate</p>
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
                How we went from an idea to transforming online education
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
                    Our founders, Alex Chen and Maria Rodriguez, both experienced the challenges of finding the right courses for their career transitions. They saw a gap in the market: despite thousands of available courses, people struggled to find the ones that matched their goals and learning styles.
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
                  <div className="bg-white border border-gray-200 rounded-full w-16 h-16 flex items-center justify-center font-bold text-brand-purple text-2xl shadow-sm">
                    2023
                  </div>
                </div>
                <div className="md:col-span-5">
                  <h3 className="text-xl font-bold mb-2">Platform Launch</h3>
                  <p className="text-gray-600">
                    We launched LearnSmartly with partnerships across 15 major learning platforms. Within the first three months, over 5,000 learners joined, and the results were remarkable: 92% reported that our recommendations significantly improved their learning outcomes.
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
        
        {/* Our Team */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-xl text-gray-600">
                The passionate people behind LearnSmartly
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: 'Alex Chen',
                  role: 'Co-Founder & CEO',
                  image: 'https://randomuser.me/api/portraits/men/32.jpg',
                  bio: 'Former Education Technology Director with a passion for making quality education accessible to everyone.',
                },
                {
                  name: 'Maria Rodriguez',
                  role: 'Co-Founder & CTO',
                  image: 'https://randomuser.me/api/portraits/women/44.jpg',
                  bio: 'AI researcher with a Ph.D. in Machine Learning and 10+ years of experience in educational technology.',
                },
                {
                  name: 'James Wilson',
                  role: 'Head of Product',
                  image: 'https://randomuser.me/api/portraits/men/46.jpg',
                  bio: 'Product leader with experience at top EdTech companies, passionate about user-centered design.',
                },
                {
                  name: 'Sarah Johnson',
                  role: 'Head of Partnerships',
                  image: 'https://randomuser.me/api/portraits/women/68.jpg',
                  bio: 'Former education platform executive with extensive experience in building strategic partnerships.',
                },
                {
                  name: 'David Kim',
                  role: 'Lead AI Engineer',
                  image: 'https://randomuser.me/api/portraits/men/64.jpg',
                  bio: 'Machine learning specialist with expertise in recommendation systems and natural language processing.',
                },
                {
                  name: 'Priya Patel',
                  role: 'Head of Learning Design',
                  image: 'https://randomuser.me/api/portraits/women/63.jpg',
                  bio: 'Educational psychologist with a focus on optimizing learning experiences for different learning styles.',
                },
              ].map((member, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden">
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
                    <Clock className="text-brand-teal h-5 w-5" />
                  </div>
                  Efficiency
                </h3>
                <p className="text-gray-600">
                  We respect your time. Our AI helps you find the right courses quickly, avoiding wasted time on content that doesn't serve your goals.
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
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                    <Mail size={18} className="mr-2" />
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
