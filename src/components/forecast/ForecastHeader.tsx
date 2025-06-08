
import React from "react";
import { Link } from "react-router-dom";
import { Bell, ArrowLeft } from "lucide-react";

const ForecastHeader = () => {
  return (
    <div className="bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/home" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <Bell className="h-6 w-6 text-gray-700" />
        </div>
        <div className="mt-4">
          <h1 className="text-2xl font-bold text-blue-600">Currency Forecast Viewer</h1>
          <p className="text-gray-600 text-sm mt-1">
            View predicted exchange rates between two currencies over a selected date range.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForecastHeader;
