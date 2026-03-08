
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Search, ChevronDown, MessageCircle, AlertTriangle } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  { question: "How can I add a new tuition payment?", answer: "Go to the 'Tuition Scheduler' section, click 'Add Payment' and fill in the required details.", category: "Payments" },
  { question: "Why are my exchange rate forecasts not updating?", answer: "Check your internet connection and make sure you have enabled notifications. Forecasts update every hour.", category: "Forecasts" },
  { question: "How can I edit my user profile?", answer: "Go to 'Settings' > 'Profile' to modify your personal information and preferences.", category: "Account" },
  { question: "How do I enable two-factor authentication?", answer: "In 'Settings' > 'Security', enable the 2FA option and follow the instructions to set up your authentication app.", category: "Security" }
];

const troubleshootingGuides = [
  { title: "Connection Issues", steps: ["Check your internet connection", "Clear your browser cache", "Restart the application", "Contact support if the problem persists"] },
  { title: "Notifications Not Received", steps: ["Check your device notification settings", "Make sure the app has necessary permissions", "Check your notification settings in the app"] }
];

const HelpCenterPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });

  const categories = ['All', 'Payments', 'Forecasts', 'Account', 'Security'];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactForm({ name: '', email: '', subject: '', message: '' });
    alert('Your message has been sent successfully!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-accent to-secondary">
      <div className="bg-card/80 backdrop-blur-md shadow-sm border-b border-border sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">🆘 Help Center</h1>
          <p className="text-muted-foreground">Find answers to your questions and get help</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 pb-24">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input type="text" placeholder="Search help articles..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 bg-card/70 border-border" />
          </div>
        </div>

        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge key={category} variant={selectedCategory === category ? "default" : "outline"} className="cursor-pointer" onClick={() => setSelectedCategory(category)}>
                {category}
              </Badge>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-card/70 backdrop-blur-sm border-border hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <MessageCircle className="h-8 w-8 text-primary mx-auto mb-2" />
              <h3 className="font-semibold">Live Chat</h3>
              <p className="text-sm text-muted-foreground">Talk to an agent</p>
            </CardContent>
          </Card>
          <Card className="bg-card/70 backdrop-blur-sm border-border hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <AlertTriangle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <h3 className="font-semibold">Report an Issue</h3>
              <p className="text-sm text-muted-foreground">Report a bug</p>
            </CardContent>
          </Card>
          <Card className="bg-card/70 backdrop-blur-sm border-border hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <Search className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold">Help Articles</h3>
              <p className="text-sm text-muted-foreground">Browse knowledge base</p>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card/70 backdrop-blur-sm border-border mb-8">
          <CardHeader><CardTitle>Frequently Asked Questions</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <Collapsible key={index}>
                  <CollapsibleTrigger className="flex items-center justify-between w-full text-left p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                    <span className="font-medium">{faq.question}</span>
                    <ChevronDown className="h-4 w-4" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-3 text-muted-foreground">{faq.answer}</CollapsibleContent>
                </Collapsible>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/70 backdrop-blur-sm border-border mb-8">
          <CardHeader><CardTitle>Troubleshooting Guides</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-6">
              {troubleshootingGuides.map((guide, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-lg mb-3">{guide.title}</h3>
                  <ol className="list-decimal list-inside space-y-2">
                    {guide.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="text-muted-foreground">{step}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/70 backdrop-blur-sm border-border">
          <CardHeader><CardTitle>Contact Support</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <Input value={contactForm.name} onChange={(e) => setContactForm({...contactForm, name: e.target.value})} required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <Input type="email" value={contactForm.email} onChange={(e) => setContactForm({...contactForm, email: e.target.value})} required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <Input value={contactForm.subject} onChange={(e) => setContactForm({...contactForm, subject: e.target.value})} required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <Textarea rows={4} value={contactForm.message} onChange={(e) => setContactForm({...contactForm, message: e.target.value})} required />
              </div>
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HelpCenterPage;
