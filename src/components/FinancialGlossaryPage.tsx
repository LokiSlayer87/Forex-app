
import React, { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search, Home, TrendingUp, History, Calendar, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

interface GlossaryEntry {
  french: string;
  english: string;
  chinese: string;
  category?: string;
}

const glossaryData: GlossaryEntry[] = [
  { french: "Actif", english: "Asset", chinese: "资产" },
  { french: "Amortissement", english: "Depreciation", chinese: "折旧" },
  { french: "Assurance vie", english: "Life Insurance", chinese: "人寿保险" },
  { french: "Bilan", english: "Balance Sheet", chinese: "资产负债表" },
  { french: "Bourse", english: "Stock Exchange", chinese: "证券交易所" },
  { french: "Budget", english: "Budget", chinese: "预算" },
  { french: "Capital", english: "Capital", chinese: "资本" },
  { french: "Crédit", english: "Credit", chinese: "信贷" },
  { french: "Crédit immobilier", english: "Mortgage", chinese: "房贷" },
  { french: "Dette publique", english: "Public Debt", chinese: "国债" },
  { french: "Dividende", english: "Dividend", chinese: "股息" },
  { french: "Épargne", english: "Savings", chinese: "储蓄" },
  { french: "Frais bancaires", english: "Bank Fees", chinese: "银行费用" },
  { french: "Inflation", english: "Inflation", chinese: "通货膨胀" },
  { french: "Investissement", english: "Investment", chinese: "投资" },
  { french: "Liquidité", english: "Liquidity", chinese: "流动性" },
  { french: "Marché financier", english: "Financial Market", chinese: "金融市场" },
  { french: "Obligation", english: "Bond", chinese: "债券" },
  { french: "Passif", english: "Liability", chinese: "负债" },
  { french: "PIB", english: "GDP", chinese: "国内生产总值" },
  { french: "Portefeuille", english: "Portfolio", chinese: "投资组合" },
  { french: "Prêt étudiant", english: "Student Loan", chinese: "学生贷款" },
  { french: "Rendement", english: "Return", chinese: "回报率" },
  { french: "Risque", english: "Risk", chinese: "风险" },
  { french: "Taux d'intérêt", english: "Interest Rate", chinese: "利率" },
  { french: "Taux de change", english: "Exchange Rate", chinese: "汇率" },
  { french: "Valeur marchande", english: "Market Value", chinese: "市场价值" },
  { french: "Virement", english: "Transfer", chinese: "转账" }
];

const FinancialGlossaryPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState('');

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const filteredGlossary = useMemo(() => {
    let filtered = glossaryData;

    if (searchTerm) {
      filtered = filtered.filter(entry =>
        entry.french.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.chinese.includes(searchTerm)
      );
    }

    if (selectedLetter) {
      filtered = filtered.filter(entry =>
        entry.french.charAt(0).toUpperCase() === selectedLetter
      );
    }

    return filtered.sort((a, b) => a.french.localeCompare(b.french));
  }, [searchTerm, selectedLetter]);

  const handleLetterClick = (letter: string) => {
    setSelectedLetter(selectedLetter === letter ? '' : letter);
    setSearchTerm('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm border-b border-white/20 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            📘 Glossaire Financier Multilingue
          </h1>
          <p className="text-gray-600">
            Découvrez les termes financiers en français, anglais et chinois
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
              placeholder="Rechercher un terme financier..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSelectedLetter('');
              }}
              className="pl-10 bg-white/70 border-gray-200"
            />
          </div>
        </div>

        {/* Alphabet Navigation */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-1 justify-center">
            {alphabet.map((letter) => (
              <Button
                key={letter}
                variant={selectedLetter === letter ? "default" : "outline"}
                size="sm"
                onClick={() => handleLetterClick(letter)}
                className="w-8 h-8 p-0 text-xs"
              >
                {letter}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4 text-center text-gray-600">
          {filteredGlossary.length} terme{filteredGlossary.length !== 1 ? 's' : ''} trouvé{filteredGlossary.length !== 1 ? 's' : ''}
        </div>

        {/* Glossary Entries */}
        <div className="space-y-4">
          {filteredGlossary.map((entry, index) => (
            <Card key={index} className="bg-white/70 backdrop-blur-sm border-gray-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="grid gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">🇫🇷</span>
                    <h3 className="text-lg font-bold text-gray-900">{entry.french}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">🇬🇧</span>
                    <p className="text-gray-700">{entry.english}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">🇨🇳</span>
                    <p className="text-gray-700">{entry.chinese}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredGlossary.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">Aucun terme trouvé pour votre recherche.</p>
          </div>
        )}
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

export default FinancialGlossaryPage;
