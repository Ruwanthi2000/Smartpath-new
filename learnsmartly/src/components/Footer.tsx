
import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, BookOpen, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-brand-blue" />
              <span className="text-xl font-bold">LearnSmartly</span>
            </div>
            <p className="text-gray-400 text-sm">
              AI-powered learning platform helping you discover the perfect courses from top platforms worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/courses" className="block text-gray-400 hover:text-white transition-colors">
                Browse Courses
              </Link>
              <Link to="/learning-paths" className="block text-gray-400 hover:text-white transition-colors">
                Learning Paths
              </Link>
              <Link to="/how-it-works" className="block text-gray-400 hover:text-white transition-colors">
                How It Works
              </Link>
              <Link to="/about" className="block text-gray-400 hover:text-white transition-colors">
                About Us
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Support</h3>
            <div className="space-y-2">
              <Link to="/contact" className="block text-gray-400 hover:text-white transition-colors">
                Contact Us
              </Link>
              <Link to="/careers" className="block text-gray-400 hover:text-white transition-colors">
                Careers
              </Link>
              <Link to="/terms" className="block text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/privacy" className="block text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center text-gray-400">
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-sm">contact@learnsmartly.com</span>
              </div>
              <div className="flex items-center text-gray-400">
                <Phone className="h-4 w-4 mr-2" />
                <span className="text-sm">+94 777733344</span>
              </div>
              <div className="flex items-center text-gray-400">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-sm">Kurunegala, Sri Lanka</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} LearnSmartly. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <a href="mailto:contact@learnsmartly.com" className="flex items-center text-gray-500 hover:text-brand-blue text-sm">
              <Mail size={16} className="mr-2" />
              contact@learnsmartly.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
