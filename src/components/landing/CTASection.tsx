
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <div className="py-20 bg-gradient-to-r from-primary to-primary/70 text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Take Control of Your Student Finances?
        </h2>
        <p className="text-xl text-primary-foreground/80">
          Join thousands of international students who trust us with their financial planning.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/signup">
            <Button size="lg" variant="secondary" className="px-8 py-4 text-lg">
              Start Free Today
            </Button>
          </Link>
          <Link to="/home">
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 px-8 py-4 text-lg">
              View Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CTASection;
