import React from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow py-8 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <Card>
            <CardContent className="p-8">
              <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
              <p className="text-gray-600 mb-8">Last updated: December 2024</p>

              <div className="prose max-w-none">
                <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
                <p className="mb-4">We collect information you provide directly to us, such as:</p>
                <ul className="list-disc pl-6 mb-6">
                  <li>Account information (name, email, password)</li>
                  <li>Profile information (skills, interests, learning goals)</li>
                  <li>Learning preferences and assessment results</li>
                  <li>Usage data and interaction with our platform</li>
                </ul>

                <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
                <p className="mb-4">We use the information we collect to:</p>
                <ul className="list-disc pl-6 mb-6">
                  <li>Provide personalized course recommendations</li>
                  <li>Improve our AI algorithms and services</li>
                  <li>Send you relevant updates and notifications</li>
                  <li>Analyze usage patterns to enhance user experience</li>
                </ul>

                <h2 className="text-2xl font-semibold mb-4">3. Information Sharing</h2>
                <p className="mb-6">
                  We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy or as required by law.
                </p>

                <h2 className="text-2xl font-semibold mb-4">4. Data Security</h2>
                <p className="mb-6">
                  We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                </p>

                <h2 className="text-2xl font-semibold mb-4">5. Your Rights</h2>
                <p className="mb-4">You have the right to:</p>
                <ul className="list-disc pl-6 mb-6">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Delete your account and data</li>
                  <li>Opt-out of marketing communications</li>
                </ul>

                <h2 className="text-2xl font-semibold mb-4">6. Cookies and Tracking</h2>
                <p className="mb-6">
                  We use cookies and similar technologies to enhance your experience, analyze usage, and provide personalized content. You can control cookie settings through your browser.
                </p>

                <h2 className="text-2xl font-semibold mb-4">7. Contact Us</h2>
                <p className="mb-6">
                  If you have any questions about this Privacy Policy, please contact us at privacy@learnsmartly.com.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;