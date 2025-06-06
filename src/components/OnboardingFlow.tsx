
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const onboardingSteps = [
  {
    title: "Welcome to ForEX",
    description: "Your student friendly guide to money",
    illustration: "🎯",
    buttonText: "Get Started"
  },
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
    buttonText: "Continue to Dashboard"
  }
];

const OnboardingFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Mark onboarding as complete and redirect to dashboard
      navigate('/dashboard');
    }
  };

  const currentStepData = onboardingSteps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-teal-400 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-2xl">
        <CardContent className="p-8 text-center">
          {/* Progress indicators */}
          <div className="flex justify-center space-x-2 mb-8">
            {onboardingSteps.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index <= currentStep ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Illustration */}
          <div className="text-6xl mb-6">
            {currentStepData.illustration}
          </div>

          {/* Content */}
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {currentStepData.title}
          </h2>
          
          <p className="text-gray-600 mb-8 leading-relaxed">
            {currentStepData.description}
          </p>

          {/* Action Button */}
          <Button 
            onClick={handleNext}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
          >
            {currentStepData.buttonText}
          </Button>

          {/* Skip option */}
          {currentStep > 0 && (
            <button 
              onClick={() => navigate('/dashboard')}
              className="mt-4 text-sm text-gray-500 hover:text-gray-700"
            >
              Skip to Dashboard
            </button>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default OnboardingFlow;
