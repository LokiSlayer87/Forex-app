
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-teal-400 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/90 backdrop-blur-sm border-0 shadow-2xl">
        <CardContent className="p-8 text-center">
          {/* Logo */}
          <div className="mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-2xl">FX</span>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">ForEX</h1>
            <p className="text-sm text-gray-600 mb-2">Your student friendly guide to money</p>
            <p className="text-xs text-gray-500">Your student friendly guide to money</p>
          </div>

          {/* Get Started Button */}
          <Button 
            onClick={() => navigate('/onboarding')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg mb-6"
          >
            Get Started
          </Button>

          {/* Bottom text */}
          <p className="text-xs text-gray-400">Beta v1.0beta</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default LandingPage;
