
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-navigate to onboarding after 2 seconds
    const timer = setTimeout(() => {
      navigate('/welcome');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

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

          {/* App Title */}
          <h1 className="text-4xl font-bold text-blue-600 mb-4">
            ForEX
          </h1>
          
          <p className="text-gray-600 mb-8">
            Your student friendly guide to money
          </p>

          {/* Footer */}
          <div className="mt-16">
            <p className="text-sm text-gray-500">Maker's Project</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SplashScreen;
