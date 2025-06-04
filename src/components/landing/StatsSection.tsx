
import React from "react";

const StatsSection = () => {
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">10,000+</div>
            <div className="text-gray-600">Students Helped</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">€2M+</div>
            <div className="text-gray-600">Payments Tracked</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">50+</div>
            <div className="text-gray-600">Universities</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">24/7</div>
            <div className="text-gray-600">Rate Monitoring</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
