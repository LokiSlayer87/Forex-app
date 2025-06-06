
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const WelcomeScreen = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/onboarding');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-teal-400 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-2xl">
        <CardContent className="p-8 text-center">
          {/* Logo with overlapping circles */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-blue-600 rounded-full"></div>
              <div className="w-16 h-16 bg-teal-400 rounded-full absolute top-0 left-8 opacity-80"></div>
            </div>
          </div>

          {/* Welcome Message */}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome to ForEX
          </h1>
          
          <p className="text-gray-600 mb-8">
            Your student friendly guide to money
          </p>

          {/* Get Started Button */}
          <Button 
            onClick={handleGetStarted}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-full"
          >
            Get Started
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default WelcomeScreen;
