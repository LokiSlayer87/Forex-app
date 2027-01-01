import { useState } from "react";
import { toast } from "sonner";
import { AlertCircle, BookmarkPlus, Check, Printer, Trash2, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import PageShell from "@/components/layout/PageShell";
import { useUserData } from "@/hooks/useUserData";
import { errorMessage } from "@/lib/errors";
import { addToList, removeFromList, type SavedComparison } from "@/lib/userStore";

interface Bank { id: string; name: string; logo: string; }
interface Metric { id: string; name: string; icon: string; }
interface BankData { [bankId: string]: { [metricId: string]: { value: string; status: 'good' | 'average' | 'poor'; }; }; }

const banks: Bank[] = [
  { id: 'bnp', name: 'BNP Paribas', logo: '🏦' },
  { id: 'sg', name: 'Société Générale', logo: '🏛️' },
  { id: 'ca', name: 'Crédit Agricole', logo: '🌾' },
  { id: 'lbp', name: 'La Banque Postale', logo: '📮' },
  { id: 'n26', name: 'N26', logo: '💳' },
  { id: 'revolut', name: 'Revolut', logo: '🔄' },
  { id: 'hello', name: 'Hello Bank!', logo: '👋' },
  { id: 'lcl', name: 'LCL', logo: '🏪' }
];

const metrics: Metric[] = [
  { id: 'fee', name: 'Monthly Maintenance Fee', icon: '💰' },
  { id: 'opening', name: 'Account Opening Time', icon: '⏱️' },
  { id: 'sepa', name: 'SEPA Transfer Support', icon: '🌍' },
  { id: 'english', name: 'English Language Support', icon: '💬' },
  { id: 'student', name: 'Student Offers / Discounts', icon: '🎓' },
  { id: 'atm', name: 'ATM Access in France', icon: '🏧' },
  { id: 'app', name: 'Mobile App Usability', icon: '📱' },
  { id: 'transfer', name: 'International Transfer Fees', icon: '💸' },
  { id: 'virtual', name: 'Virtual Card Availability', icon: '💳' },
  { id: 'support', name: 'Customer Support Rating', icon: '⭐' }
];

const bankData: BankData = {
  bnp: { fee: { value: '€7/month', status: 'average' }, opening: { value: '5-7 days', status: 'average' }, sepa: { value: 'Full support', status: 'good' }, english: { value: 'Limited', status: 'poor' }, student: { value: 'Yes', status: 'good' }, atm: { value: '7,000+ ATMs', status: 'good' }, app: { value: '4.2/5', status: 'good' }, transfer: { value: '€15-25', status: 'average' }, virtual: { value: 'Yes', status: 'good' }, support: { value: '3.8/5', status: 'average' } },
  sg: { fee: { value: '€6/month', status: 'average' }, opening: { value: '7-10 days', status: 'poor' }, sepa: { value: 'Full support', status: 'good' }, english: { value: 'Limited', status: 'poor' }, student: { value: 'Yes', status: 'good' }, atm: { value: '6,500+ ATMs', status: 'good' }, app: { value: '4.0/5', status: 'average' }, transfer: { value: '€20-30', status: 'poor' }, virtual: { value: 'Yes', status: 'good' }, support: { value: '3.5/5', status: 'average' } },
  ca: { fee: { value: '€5/month', status: 'good' }, opening: { value: '3-5 days', status: 'good' }, sepa: { value: 'Full support', status: 'good' }, english: { value: 'Basic', status: 'poor' }, student: { value: 'Yes', status: 'good' }, atm: { value: '8,000+ ATMs', status: 'good' }, app: { value: '4.1/5', status: 'good' }, transfer: { value: '€10-20', status: 'average' }, virtual: { value: 'Limited', status: 'average' }, support: { value: '3.9/5', status: 'average' } },
  lbp: { fee: { value: '€3/month', status: 'good' }, opening: { value: '5-8 days', status: 'average' }, sepa: { value: 'Full support', status: 'good' }, english: { value: 'Very limited', status: 'poor' }, student: { value: 'Basic', status: 'average' }, atm: { value: '17,000+ ATMs', status: 'good' }, app: { value: '3.8/5', status: 'average' }, transfer: { value: '€12-18', status: 'average' }, virtual: { value: 'No', status: 'poor' }, support: { value: '3.6/5', status: 'average' } },
  n26: { fee: { value: 'Free', status: 'good' }, opening: { value: '1-2 days', status: 'good' }, sepa: { value: 'Full support', status: 'good' }, english: { value: 'Full support', status: 'good' }, student: { value: 'Limited', status: 'average' }, atm: { value: '2,000+ ATMs', status: 'average' }, app: { value: '4.5/5', status: 'good' }, transfer: { value: '€1.70', status: 'good' }, virtual: { value: 'Yes', status: 'good' }, support: { value: '4.1/5', status: 'good' } },
  revolut: { fee: { value: 'Free', status: 'good' }, opening: { value: '10 minutes', status: 'good' }, sepa: { value: 'Full support', status: 'good' }, english: { value: 'Full support', status: 'good' }, student: { value: 'Yes', status: 'good' }, atm: { value: '1,500+ ATMs', status: 'average' }, app: { value: '4.6/5', status: 'good' }, transfer: { value: 'Free (limits)', status: 'good' }, virtual: { value: 'Yes', status: 'good' }, support: { value: '3.9/5', status: 'average' } },
  hello: { fee: { value: 'Free', status: 'good' }, opening: { value: '2-3 days', status: 'good' }, sepa: { value: 'Full support', status: 'good' }, english: { value: 'Good support', status: 'good' }, student: { value: 'Yes', status: 'good' }, atm: { value: '6,500+ ATMs', status: 'good' }, app: { value: '4.3/5', status: 'good' }, transfer: { value: '€1-5', status: 'good' }, virtual: { value: 'Yes', status: 'good' }, support: { value: '4.0/5', status: 'good' } },
  lcl: { fee: { value: '€8/month', status: 'average' }, opening: { value: '4-6 days', status: 'average' }, sepa: { value: 'Full support', status: 'good' }, english: { value: 'Basic', status: 'poor' }, student: { value: 'Yes', status: 'good' }, atm: { value: '7,500+ ATMs', status: 'good' }, app: { value: '4.0/5', status: 'average' }, transfer: { value: '€15-22', status: 'average' }, virtual: { value: 'Yes', status: 'good' }, support: { value: '3.7/5', status: 'average' } }
};

const CARD = "bg-card/80 backdrop-blur-sm shadow-lg border-0";
const MAX_BANKS = 4;
const MAX_METRICS = 5;

const STATUS = {
  good: { label: "Good", className: "text-green-700 bg-green-50 hover:bg-green-50", Icon: Check },
  average: { label: "Average", className: "text-yellow-700 bg-yellow-50 hover:bg-yellow-50", Icon: AlertCircle },
  poor: { label: "Poor", className: "text-destructive bg-destructive/10 hover:bg-destructive/10", Icon: X },
};

const toggleItem = (items: string[], id: string, max: number) =>
  items.includes(id) ? items.filter((item) => item !== id) : items.length < max ? [...items, id] : items;

const BankComparisonPage = () => {
  const { uid, profile, ready } = useUserData();
  const [selectedBanks, setSelectedBanks] = useState<string[]>(["bnp", "n26"]);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(["fee", "opening", "english", "student", "app"]);
  const [saving, setSaving] = useState(false);

  // Always list them in the same order, whatever order they were picked in.
  const shownBanks = banks.filter((bank) => selectedBanks.includes(bank.id));
  const shownMetrics = metrics.filter((metric) => selectedMetrics.includes(metric.id));
  const canCompare = shownBanks.length >= 2 && shownMetrics.length > 0;

  const handleSave = async () => {
    const comparison: SavedComparison = {
      id: crypto.randomUUID(),
      name: shownBanks.map((bank) => bank.name).join(" vs "),
      banks: shownBanks.map((bank) => bank.id),
      metrics: shownMetrics.map((metric) => metric.id),
    };
    const same = (a: string[], b: string[]) => a.join() === b.join();
    if (profile.comparisons.some((c) => same(c.banks, comparison.banks) && same(c.metrics, comparison.metrics))) {
      toast("You've already saved this comparison");
      return;
    }
    setSaving(true);
    try {
      await addToList(uid!, "comparisons", comparison);
      toast.success("Comparison saved");
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const handleOpen = (comparison: SavedComparison) => {
    setSelectedBanks(comparison.banks);
    setSelectedMetrics(comparison.metrics);
    document.getElementById("comparison")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <PageShell title="Compare Local Banks" description="Find the bank that fits your student life in France.">
      <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] xl:grid-cols-[22rem_minmax(0,1fr)] gap-6 items-start print:block">
        <div className="space-y-6 print:hidden">
          <Card className={CARD}>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Choose banks to compare</CardTitle>
              <p className="text-sm text-muted-foreground">Select 2 to {MAX_BANKS} banks ({selectedBanks.length} selected)</p>
            </CardHeader>
            <CardContent className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              {banks.map((bank) => {
                const selected = selectedBanks.includes(bank.id);
                return (
                  <button
                    key={bank.id}
                    type="button"
                    aria-pressed={selected}
                    disabled={!selected && selectedBanks.length >= MAX_BANKS}
                    onClick={() => setSelectedBanks((items) => toggleItem(items, bank.id, MAX_BANKS))}
                    className={`p-3 rounded-lg border-2 text-center transition-colors disabled:opacity-50 ${selected ? "border-primary bg-primary/10" : "border-border bg-card enabled:hover:border-muted-foreground/30"}`}
                  >
                    <span className="block text-2xl mb-1" aria-hidden>{bank.logo}</span>
                    <span className="text-sm font-medium">{bank.name}</span>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card className={CARD}>
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Select comparison metrics</CardTitle>
              <p className="text-sm text-muted-foreground">Choose up to {MAX_METRICS} ({selectedMetrics.length}/{MAX_METRICS} selected)</p>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 lg:grid-cols-1 gap-x-8 gap-y-1">
              {metrics.map((metric) => (
                <label key={metric.id} htmlFor={metric.id} className="flex items-center gap-3 p-2 -mx-2 rounded-lg hover:bg-muted text-sm font-medium cursor-pointer">
                  <Checkbox
                    id={metric.id}
                    checked={selectedMetrics.includes(metric.id)}
                    onCheckedChange={() => setSelectedMetrics((items) => toggleItem(items, metric.id, MAX_METRICS))}
                    disabled={!selectedMetrics.includes(metric.id) && selectedMetrics.length >= MAX_METRICS}
                  />
                  <span aria-hidden>{metric.icon}</span>{metric.name}
                </label>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 min-w-0">
          <Card id="comparison" className={`${CARD} scroll-mt-20 print:shadow-none`}>
            <CardHeader className="pb-4 flex-row flex-wrap items-center justify-between gap-3 space-y-0">
              <CardTitle className="text-lg">Bank Comparison</CardTitle>
              <div className="flex gap-2 print:hidden">
                <Button variant="outline" size="sm" onClick={() => window.print()} disabled={!canCompare}><Printer className="h-4 w-4 mr-2" />Print or PDF</Button>
                <Button size="sm" onClick={handleSave} disabled={!canCompare || saving || !ready}><BookmarkPlus className="h-4 w-4 mr-2" />Save</Button>
              </div>
            </CardHeader>
            <CardContent>
              {canCompare ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th scope="col" className="sticky left-0 z-10 bg-card text-left py-3 pr-2 sm:pr-3 font-medium">Features</th>
                        {shownBanks.map((bank) => (
                          <th key={bank.id} scope="col" className="py-3 px-1.5 sm:px-3 lg:px-1 xl:px-3 font-medium text-center">
                            <span className="block text-xl" aria-hidden>{bank.logo}</span>{bank.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {shownMetrics.map((metric) => (
                        <tr key={metric.id} className="border-b border-border last:border-0">
                          <th scope="row" className="sticky left-0 z-10 bg-card py-3 pr-2 sm:pr-3 text-left text-xs sm:text-sm font-medium"><span aria-hidden className="hidden sm:inline">{metric.icon} </span>{metric.name}</th>
                          {shownBanks.map((bank) => {
                            const { value, status } = bankData[bank.id][metric.id];
                            const { className, Icon, label } = STATUS[status];
                            return (
                              <td key={bank.id} className="py-3 px-1.5 sm:px-3 lg:px-1 xl:px-3 text-center">
                                <Badge className={`border-0 whitespace-nowrap px-2 sm:px-2.5 ${className}`}><Icon className="h-3.5 w-3.5 mr-1" aria-label={label} />{value}</Badge>
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="py-10 text-center text-sm text-muted-foreground">Choose at least 2 banks and 1 metric to compare them.</p>
              )}
              <div className="mt-4 pt-4 border-t border-border flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
                {Object.values(STATUS).map(({ label, className, Icon }) => (
                  <span key={label} className="flex items-center gap-1.5"><span className={`rounded-full p-1 ${className}`}><Icon className="h-3 w-3" /></span>{label}</span>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">These figures are a guide and may be out of date. Check fees and offers on the bank's own website before you open an account.</p>
            </CardContent>
          </Card>

          {profile.comparisons.length > 0 && (
            <Card className={`${CARD} print:hidden`}>
              <CardHeader className="pb-3"><CardTitle className="text-lg">Saved Comparisons</CardTitle></CardHeader>
              <CardContent>
                <ul className="divide-y divide-border">
                  {profile.comparisons.map((comparison) => (
                    <li key={comparison.id} className="flex items-center gap-2 py-1">
                      <button type="button" onClick={() => handleOpen(comparison)} className="flex-1 min-w-0 text-left py-2 group">
                        <span className="block text-sm font-medium group-hover:text-primary transition-colors">{comparison.name}</span>
                        <span className="text-xs text-muted-foreground">{comparison.metrics.length} {comparison.metrics.length === 1 ? "metric" : "metrics"}</span>
                      </button>
                      <Button variant="ghost" size="icon" aria-label={`Delete ${comparison.name}`} onClick={() => removeFromList(uid!, "comparisons", comparison).catch((e) => toast.error(errorMessage(e)))}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </PageShell>
  );
};

export default BankComparisonPage;
