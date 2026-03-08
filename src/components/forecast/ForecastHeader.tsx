
import React from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const ForecastHeader = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-card/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
            <ArrowLeft className="h-5 w-5" /><span className="hidden sm:inline">Back</span>
          </Button>
          <Bell className="h-6 w-6 text-muted-foreground" />
        </div>
        <div className="mt-4">
          <h1 className="text-xl sm:text-2xl font-bold text-primary">Currency Forecast Viewer</h1>
          <p className="text-muted-foreground text-sm mt-1">View predicted exchange rates between two currencies over a selected date range.</p>
        </div>
      </div>
    </div>
  );
};

export default ForecastHeader;
