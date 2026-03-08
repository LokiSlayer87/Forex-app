
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-bold">ForEx Student</h3>
            <p className="text-primary-foreground/60">
              Empowering international students with smart financial tools for their journey in France.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Features</h4>
            <ul className="space-y-2 text-primary-foreground/60">
              <li><Link to="/dashboard" className="hover:text-primary-foreground transition-colors">Exchange Rates</Link></li>
              <li><Link to="/tuition-scheduler" className="hover:text-primary-foreground transition-colors">Payment Scheduler</Link></li>
              <li><Link to="/bank-comparison" className="hover:text-primary-foreground transition-colors">Bank Comparison</Link></li>
              <li><Link to="/blog" className="hover:text-primary-foreground transition-colors">Student Guides</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Support</h4>
            <ul className="space-y-2 text-primary-foreground/60">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold">Legal</h4>
            <ul className="space-y-2 text-primary-foreground/60">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2024 ForEx Student. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
