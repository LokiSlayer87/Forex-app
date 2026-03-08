
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const onboardingSteps = [
  {
    title: "International Transactions",
    description: "Send money across borders with ease and competitive rates",
    illustration: "🌍",
    buttonText: "Continue"
  },
  {
    title: "Save money with student deals",
    description: "Get exclusive discounts and better exchange rates as a student",
    illustration: "💰",
    buttonText: "Continue"
  },
  {
    title: "Bank in English",
    description: "Simple, clear banking designed for international students",
    illustration: "🏦",
    buttonText: "Continue"
  },
  {
    title: "Get Started Today",
    description: "Join thousands of students managing their money smarter",
    illustration: "🚀",
    buttonText: "Continue to Login"
  }
];

const OnboardingFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/login');
    }
  };

  const currentStepData = onboardingSteps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-primary/80 to-accent flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card shadow-2xl">
        <CardContent className="p-8 text-center">
          <div className="flex justify-center space-x-2 mb-8">
            {onboardingSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index <= currentStep ? 'bg-primary' : 'bg-muted-foreground/30'
                }`}
              />
            ))}
          </div>

          <div className="text-6xl mb-6">
            {currentStepData.illustration}
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-4">
            {currentStepData.title}
          </h2>
          
          <p className="text-muted-foreground mb-8 leading-relaxed">
            {currentStepData.description}
          </p>

          <Button 
            onClick={handleNext}
            className="w-full py-3"
          >
            {currentStepData.buttonText}
          </Button>

          <button 
            onClick={() => navigate('/login')}
            className="mt-4 text-sm text-muted-foreground hover:text-foreground"
          >
            Skip to Login
          </button>
        </CardContent>
      </Card>
    </div>
  );
};

export default OnboardingFlow;
