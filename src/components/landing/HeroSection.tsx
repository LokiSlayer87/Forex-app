
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const { state } = useLocation();
  return (
    <div className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Smart ForEx Solutions for
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-foreground"> International Students</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Monitor exchange rates, schedule tuition payments, compare banks, and navigate student life in France with our comprehensive platform designed specifically for international students.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signup" state={state}>
              <Button size="lg" className="px-8 py-4 text-lg">
                Get Started Free
              </Button>
            </Link>
            <Link to="/blog">
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg">
                Read Student Guides
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Daily ECB Exchange Rates
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              Free for Students
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent-foreground rounded-full"></div>
              Private to You
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
