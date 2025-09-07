import React from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Clock, 
  Users, 
  Briefcase,
  Heart,
  Coffee,
  Zap,
  Globe
} from 'lucide-react';

const Careers = () => {
  const openPositions = [
    {
      title: "Senior AI Engineer",
      department: "Engineering",
      location: "Kurunegala, Sri Lanka, / Remote",
      type: "Full-time",
      description: "Join our AI team to build next-generation recommendation systems that help millions of learners find their perfect courses."
    },
    {
      title: "Product Manager - Learning Experience",
      department: "Product",
      location: "Colombo, Sri Lanka / Remote",
      type: "Full-time",
      description: "Lead the development of innovative features that enhance the personalized learning experience for our users."
    },
    {
      title: "UX Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      description: "Design intuitive and delightful user experiences that make learning accessible and engaging for everyone."
    },
    {
      title: "Data Scientist",
      department: "Data Science",
      location: "Nugegoda, Sri Lanka / Remote",
      type: "Full-time",
      description: "Analyze learning patterns and outcomes to improve our AI algorithms and provide insights for product development."
    },
    {
      title: "Marketing Manager",
      department: "Marketing",
      location: "Remote",
      type: "Full-time",
      description: "Drive growth and brand awareness through innovative marketing strategies and campaigns."
    }
  ];

  const benefits = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Health & Wellness",
      description: "Comprehensive health insurance, mental health support, and wellness programs"
    },
    {
      icon: <Coffee className="h-6 w-6" />,
      title: "Work-Life Balance",
      description: "Flexible hours, unlimited PTO, and remote work options"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Learning & Growth",
      description: "Professional development budget, conference attendance, and internal learning programs"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Global Impact",
      description: "Work on products that help millions of people worldwide achieve their learning goals"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Join Our Mission to Transform Learning
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              We're building the future of personalized education. Join our team of passionate individuals who are making learning accessible and effective for everyone.
            </p>
            <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90">
              View Open Positions
            </Button>
          </div>
        </section>

        {/* Company Culture */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Work at LearnSmartly?</h2>
              <p className="text-xl text-gray-600">
                We're more than just a company - we're a community of learners and innovators
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="bg-brand-blue/10 p-3 rounded-full w-fit mx-auto mb-4">
                      {benefit.icon}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Open Positions</h2>
              <p className="text-xl text-gray-600">
                Find your next opportunity to make an impact
              </p>
            </div>

            <div className="space-y-6">
              {openPositions.map((position, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-semibold">{position.title}</h3>
                          <Badge variant="secondary">{position.department}</Badge>
                        </div>
                        <p className="text-gray-600 mb-4">{position.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {position.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {position.type}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 md:mt-0 md:ml-6">
                        <Button>Apply Now</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">
                Don't see a position that fits? We're always looking for talented people.
              </p>
              <Button variant="outline">Send Us Your Resume</Button>
            </div>
          </div>
        </section>

        {/* Team Stats */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-3xl font-bold text-brand-blue mb-2">50+</p>
                <p className="text-gray-600">Team Members</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-brand-purple mb-2">15+</p>
                <p className="text-gray-600">Countries</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-brand-teal mb-2">95%</p>
                <p className="text-gray-600">Employee Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-600 mb-2">4.8</p>
                <p className="text-gray-600">Glassdoor Rating</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Careers;