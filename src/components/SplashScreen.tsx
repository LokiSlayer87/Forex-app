
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardContent } from '@/components/ui/card';

const SplashScreen = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    const timer = setTimeout(() => {
      navigate(isAuthenticated ? '/home' : '/welcome', { replace: true });
    }, isAuthenticated ? 600 : 2000);

    return () => clearTimeout(timer);
  }, [navigate, isAuthenticated, isLoading]);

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

          <h1 className="text-4xl font-bold text-primary mb-4">
            ForEX
          </h1>
          
          <p className="text-muted-foreground mb-8">
            Your student friendly guide to money
          </p>

          <div className="mt-16">
            <p className="text-sm text-muted-foreground">Maker's Project</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SplashScreen;
