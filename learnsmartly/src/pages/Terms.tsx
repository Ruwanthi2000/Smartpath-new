import React from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-grow py-8 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <Card>
            <CardContent className="p-8">
              <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
              <p className="text-gray-600 mb-8">Last updated: December 2024</p>

              <div className="prose max-w-none">
                <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
                <p className="mb-6">
                  By accessing and using LearnSmartly ("Service"), you accept and agree to be bound by the terms and provision of this agreement.
                </p>

                <h2 className="text-2xl font-semibold mb-4">2. Description of Service</h2>
                <p className="mb-6">
                  LearnSmartly is an AI-powered learning platform that provides personalized course recommendations from various online learning platforms including Coursera, Udemy, and edX.
                </p>

                <h2 className="text-2xl font-semibold mb-4">3. User Accounts</h2>
                <p className="mb-4">To access certain features of the Service, you must register for an account. You agree to:</p>
                <ul className="list-disc pl-6 mb-6">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the security of your password</li>
                  <li>Accept responsibility for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized use</li>
                </ul>

                <h2 className="text-2xl font-semibold mb-4">4. Acceptable Use</h2>
                <p className="mb-4">You agree not to use the Service to:</p>
                <ul className="list-disc pl-6 mb-6">
                  <li>Violate any applicable laws or regulations</li>
                  <li>Infringe on intellectual property rights</li>
                  <li>Transmit harmful or malicious content</li>
                  <li>Interfere with the Service's operation</li>
                </ul>

                <h2 className="text-2xl font-semibold mb-4">5. Privacy Policy</h2>
                <p className="mb-6">
                  Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service.
                </p>

                <h2 className="text-2xl font-semibold mb-4">6. Intellectual Property</h2>
                <p className="mb-6">
                  The Service and its original content, features, and functionality are owned by LearnSmartly and are protected by international copyright, trademark, and other intellectual property laws.
                </p>

                <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
                <p className="mb-6">
                  In no event shall LearnSmartly be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of the Service.
                </p>

                <h2 className="text-2xl font-semibold mb-4">8. Changes to Terms</h2>
                <p className="mb-6">
                  We reserve the right to modify these terms at any time. We will notify users of any material changes via email or through the Service.
                </p>

                <h2 className="text-2xl font-semibold mb-4">9. Contact Information</h2>
                <p className="mb-6">
                  If you have any questions about these Terms of Service, please contact us at legal@learnsmartly.com.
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

export default Terms;