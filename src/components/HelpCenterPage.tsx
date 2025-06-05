
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Search, ChevronDown, MessageCircle, AlertTriangle, Home, TrendingUp, History, Calendar, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const faqs: FAQ[] = [
  {
    question: "Comment puis-je ajouter un nouveau paiement de frais de scolarité ?",
    answer: "Rendez-vous dans la section 'Planificateur de frais de scolarité', cliquez sur 'Ajouter un paiement' et remplissez les détails requis.",
    category: "Payments"
  },
  {
    question: "Pourquoi mes prévisions de taux de change ne se mettent-elles pas à jour ?",
    answer: "Vérifiez votre connexion internet et assurez-vous d'avoir autorisé les notifications. Les prévisions se mettent à jour toutes les heures.",
    category: "Forecasts"
  },
  {
    question: "Comment puis-je modifier mon profil utilisateur ?",
    answer: "Allez dans 'Paramètres' > 'Profil' pour modifier vos informations personnelles et préférences.",
    category: "Account"
  },
  {
    question: "Comment activer l'authentification à deux facteurs ?",
    answer: "Dans 'Paramètres' > 'Sécurité', activez l'option 2FA et suivez les instructions pour configurer votre application d'authentification.",
    category: "Security"
  }
];

const troubleshootingGuides = [
  {
    title: "Problèmes de connexion",
    steps: [
      "Vérifiez votre connexion internet",
      "Videz le cache de votre navigateur",
      "Redémarrez l'application",
      "Contactez le support si le problème persiste"
    ]
  },
  {
    title: "Notifications non reçues",
    steps: [
      "Vérifiez les paramètres de notification de votre appareil",
      "Assurez-vous que l'application a les permissions nécessaires",
      "Vérifiez vos paramètres de notification dans l'app"
    ]
  }
];

const HelpCenterPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const categories = ['All', 'Payments', 'Forecasts', 'Account', 'Security'];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    // Reset form
    setContactForm({ name: '', email: '', subject: '', message: '' });
    alert('Votre message a été envoyé avec succès !');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            🆘 Centre d'Aide
          </h1>
          <p className="text-gray-600">
            Trouvez des réponses à vos questions et obtenez de l'aide
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Rechercher dans l'aide..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/70 border-gray-200"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-white/70 backdrop-blur-sm border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <MessageCircle className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-semibold">Chat en Direct</h3>
              <p className="text-sm text-gray-600">Parlez à un agent</p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/70 backdrop-blur-sm border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <AlertTriangle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <h3 className="font-semibold">Signaler un Problème</h3>
              <p className="text-sm text-gray-600">Rapporter un bug</p>
            </CardContent>
          </Card>
          
          <Card className="bg-white/70 backdrop-blur-sm border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 text-center">
              <Search className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold">Articles d'Aide</h3>
              <p className="text-sm text-gray-600">Parcourir la base de connaissances</p>
            </CardContent>
          </Card>
        </div>

        {/* FAQs */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 mb-8">
          <CardHeader>
            <CardTitle>Questions Fréquemment Posées</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <Collapsible key={index}>
                  <CollapsibleTrigger className="flex items-center justify-between w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <span className="font-medium">{faq.question}</span>
                    <ChevronDown className="h-4 w-4" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-3 text-gray-700">
                    {faq.answer}
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Troubleshooting Guides */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200 mb-8">
          <CardHeader>
            <CardTitle>Guides de Dépannage</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {troubleshootingGuides.map((guide, index) => (
                <div key={index}>
                  <h3 className="font-semibold text-lg mb-3">{guide.title}</h3>
                  <ol className="list-decimal list-inside space-y-2">
                    {guide.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="text-gray-700">{step}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Contact Form */}
        <Card className="bg-white/70 backdrop-blur-sm border-gray-200">
          <CardHeader>
            <CardTitle>Contactez le Support</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Nom</label>
                  <Input
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <Input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Sujet</label>
                <Input
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Envoyer le Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center max-w-md mx-auto">
          <Link to="/home" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Link>
          <Link to="/dashboard" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <TrendingUp className="h-5 w-5" />
            <span className="text-xs">Forecast</span>
          </Link>
          <Link to="/dashboard" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <History className="h-5 w-5" />
            <span className="text-xs">History</span>
          </Link>
          <Link to="/tuition-scheduler" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <Calendar className="h-5 w-5" />
            <span className="text-xs">Scheduler</span>
          </Link>
          <Link to="/dashboard" className="flex flex-col items-center gap-1 p-2 text-gray-600 hover:text-blue-600 transition-colors">
            <Settings className="h-5 w-5" />
            <span className="text-xs">Settings</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HelpCenterPage;
