import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import PageShell from "@/components/layout/PageShell";

interface GlossaryEntry {
  french: string;
  english: string;
  chinese: string;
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

/** Ignores accents and case, so "epargne" finds "Épargne". */
const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const letters = [...new Set(glossaryData.map((entry) => normalize(entry.french)[0].toUpperCase()))].sort();

const FinancialGlossaryPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLetter, setSelectedLetter] = useState("");

  const entries = useMemo(() => {
    const query = normalize(searchTerm.trim());
    return glossaryData
      .filter((entry) => [entry.french, entry.english, entry.chinese].some((term) => normalize(term).includes(query)))
      .filter((entry) => !selectedLetter || normalize(entry.french)[0].toUpperCase() === selectedLetter)
      .sort((a, b) => a.french.localeCompare(b.french, "fr"));
  }, [searchTerm, selectedLetter]);

  return (
    <PageShell title="Multilingual Financial Glossary" description="Discover financial terms in French, English and Chinese.">
      <div className="space-y-4">
        <div className="relative max-w-lg">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input type="search" aria-label="Search for a financial term" placeholder="Search for a financial term..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setSelectedLetter(""); }} className="pl-11 h-12 rounded-xl bg-card shadow-sm" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {letters.map((letter) => (
            <Button key={letter} variant={selectedLetter === letter ? "default" : "outline"} size="sm" aria-pressed={selectedLetter === letter} onClick={() => { setSelectedLetter(selectedLetter === letter ? "" : letter); setSearchTerm(""); }} className="w-9 h-9 p-0">
              {letter}
            </Button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground" role="status">{entries.length} {entries.length === 1 ? "term" : "terms"}</p>
      </div>

      {entries.length === 0 ? (
        <p className="text-center py-12 text-muted-foreground">No terms found for your search.</p>
      ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {entries.map((entry) => (
            <li key={entry.french}>
              <Card className="bg-card/80 backdrop-blur-sm shadow-sm border-0 h-full">
                <CardContent className="p-5 space-y-2">
                  <h2 className="text-lg font-bold" lang="fr"><span className="text-sm mr-2" aria-hidden>🇫🇷</span>{entry.french}</h2>
                  <p><span className="text-sm mr-2" aria-hidden>🇬🇧</span>{entry.english}</p>
                  <p lang="zh"><span className="text-sm mr-2" aria-hidden>🇨🇳</span>{entry.chinese}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
};

export default FinancialGlossaryPage;
