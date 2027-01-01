
import React from "react";

const StatsSection = () => {
  return (
    <div className="py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">4</div>
            <div className="text-muted-foreground">Currencies Against the Euro</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">8</div>
            <div className="text-muted-foreground">Banks Compared</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">6</div>
            <div className="text-muted-foreground">Student Guides</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">3</div>
            <div className="text-muted-foreground">Glossary Languages</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
