
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  const { state } = useLocation();
  return (
    <div className="py-14 md:py-20 bg-gradient-to-r from-primary to-primary/70 text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Take Control of Your Student Finances?
        </h2>
        <p className="text-lg md:text-xl text-primary-foreground/80">
          Track your tuition, follow exchange rates and compare banks in one place, for free.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/signup" state={state}>
            <Button size="lg" variant="secondary" className="px-8 py-4 text-lg">
              Start Free Today
            </Button>
          </Link>
          <Link to="/blog">
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground px-8 py-4 text-lg">
              Read Student Guides
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CTASection;
