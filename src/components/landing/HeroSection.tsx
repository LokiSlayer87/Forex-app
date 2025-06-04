
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Smart ForEx Solutions for
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> International Students</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Monitor exchange rates, schedule tuition payments, compare banks, and navigate student life in France with our comprehensive platform designed specifically for international students.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
                Get Started Free
              </Button>
            </Link>
            <Link to="/home">
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg">
                View Dashboard
              </Button>
            </Link>
          </div>

          <div className="flex justify-center items-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Live Exchange Rates
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              Free for Students
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              24/7 Support
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
