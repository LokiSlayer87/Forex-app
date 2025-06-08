
import React from "react";
import { Link } from "react-router-dom";
import { TrendingUp, Calendar, Building2 } from "lucide-react";

const BottomNavigation = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-white/20">
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex justify-around">
          <Link to="/home" className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-gray-600 rounded"></div>
            </div>
            <span className="text-xs text-gray-600">Home</span>
          </Link>
          
          <Link to="/dashboard" className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-gray-600" />
            </div>
            <span className="text-xs text-gray-600">Rates</span>
          </Link>
          
          <Link to="/tuition-scheduler" className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-4 h-4 text-gray-600" />
            </div>
            <span className="text-xs text-gray-600">Payments</span>
          </Link>
          
          <Link to="/currency-forecast" className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-xs text-blue-600">Forecast</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BottomNavigation;
