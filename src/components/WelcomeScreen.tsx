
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
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary/80 to-accent flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card shadow-2xl">
        <CardContent className="p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-primary rounded-full"></div>
              <div className="w-16 h-16 bg-accent rounded-full absolute top-0 left-8 opacity-80"></div>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-foreground mb-4">
            Welcome to ForEX
          </h1>
          
          <p className="text-muted-foreground mb-8">
            Your student friendly guide to money
          </p>

          <Button 
            onClick={handleGetStarted}
            className="w-full py-3 rounded-full"
          >
            Get Started
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default WelcomeScreen;
