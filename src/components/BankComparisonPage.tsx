
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Download, Building2, Check, X, AlertCircle } from "lucide-react";

interface Bank {
  id: string;
  name: string;
  logo: string;
}

interface Metric {
  id: string;
  name: string;
  icon: string;
}

interface BankData {
  [bankId: string]: {
    [metricId: string]: {
      value: string;
      status: 'good' | 'average' | 'poor';
    };
  };
}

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
  bnp: {
    fee: { value: '€7/month', status: 'average' },
    opening: { value: '5-7 days', status: 'average' },
    sepa: { value: 'Full support', status: 'good' },
    english: { value: 'Limited', status: 'poor' },
    student: { value: 'Yes', status: 'good' },
    atm: { value: '7,000+ ATMs', status: 'good' },
    app: { value: '4.2/5', status: 'good' },
    transfer: { value: '€15-25', status: 'average' },
    virtual: { value: 'Yes', status: 'good' },
    support: { value: '3.8/5', status: 'average' }
  },
  sg: {
    fee: { value: '€6/month', status: 'average' },
    opening: { value: '7-10 days', status: 'poor' },
    sepa: { value: 'Full support', status: 'good' },
    english: { value: 'Limited', status: 'poor' },
    student: { value: 'Yes', status: 'good' },
    atm: { value: '6,500+ ATMs', status: 'good' },
    app: { value: '4.0/5', status: 'average' },
    transfer: { value: '€20-30', status: 'poor' },
    virtual: { value: 'Yes', status: 'good' },
    support: { value: '3.5/5', status: 'average' }
  },
  ca: {
    fee: { value: '€5/month', status: 'good' },
    opening: { value: '3-5 days', status: 'good' },
    sepa: { value: 'Full support', status: 'good' },
    english: { value: 'Basic', status: 'poor' },
    student: { value: 'Yes', status: 'good' },
    atm: { value: '8,000+ ATMs', status: 'good' },
    app: { value: '4.1/5', status: 'good' },
    transfer: { value: '€10-20', status: 'average' },
    virtual: { value: 'Limited', status: 'average' },
    support: { value: '3.9/5', status: 'average' }
  },
  lbp: {
    fee: { value: '€3/month', status: 'good' },
    opening: { value: '5-8 days', status: 'average' },
    sepa: { value: 'Full support', status: 'good' },
    english: { value: 'Very limited', status: 'poor' },
    student: { value: 'Basic', status: 'average' },
    atm: { value: '17,000+ ATMs', status: 'good' },
    app: { value: '3.8/5', status: 'average' },
    transfer: { value: '€12-18', status: 'average' },
    virtual: { value: 'No', status: 'poor' },
    support: { value: '3.6/5', status: 'average' }
  },
  n26: {
    fee: { value: 'Free', status: 'good' },
    opening: { value: '1-2 days', status: 'good' },
    sepa: { value: 'Full support', status: 'good' },
    english: { value: 'Full support', status: 'good' },
    student: { value: 'Limited', status: 'average' },
    atm: { value: '2,000+ ATMs', status: 'average' },
    app: { value: '4.5/5', status: 'good' },
    transfer: { value: '€1.70', status: 'good' },
    virtual: { value: 'Yes', status: 'good' },
    support: { value: '4.1/5', status: 'good' }
  },
  revolut: {
    fee: { value: 'Free', status: 'good' },
    opening: { value: '10 minutes', status: 'good' },
    sepa: { value: 'Full support', status: 'good' },
    english: { value: 'Full support', status: 'good' },
    student: { value: 'Yes', status: 'good' },
    atm: { value: '1,500+ ATMs', status: 'average' },
    app: { value: '4.6/5', status: 'good' },
    transfer: { value: 'Free (limits)', status: 'good' },
    virtual: { value: 'Yes', status: 'good' },
    support: { value: '3.9/5', status: 'average' }
  },
  hello: {
    fee: { value: 'Free', status: 'good' },
    opening: { value: '2-3 days', status: 'good' },
    sepa: { value: 'Full support', status: 'good' },
    english: { value: 'Good support', status: 'good' },
    student: { value: 'Yes', status: 'good' },
    atm: { value: '6,500+ ATMs', status: 'good' },
    app: { value: '4.3/5', status: 'good' },
    transfer: { value: '€1-5', status: 'good' },
    virtual: { value: 'Yes', status: 'good' },
    support: { value: '4.0/5', status: 'good' }
  },
  lcl: {
    fee: { value: '€8/month', status: 'average' },
    opening: { value: '4-6 days', status: 'average' },
    sepa: { value: 'Full support', status: 'good' },
    english: { value: 'Basic', status: 'poor' },
    student: { value: 'Yes', status: 'good' },
    atm: { value: '7,500+ ATMs', status: 'good' },
    app: { value: '4.0/5', status: 'average' },
    transfer: { value: '€15-22', status: 'average' },
    virtual: { value: 'Yes', status: 'good' },
    support: { value: '3.7/5', status: 'average' }
  }
};

const BankComparisonPage = () => {
  const [selectedBanks, setSelectedBanks] = useState<string[]>(['bnp', 'n26']);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(['fee', 'opening', 'english', 'student', 'app']);

  const handleBankToggle = (bankId: string) => {
    setSelectedBanks(prev => {
      if (prev.includes(bankId)) {
        return prev.filter(id => id !== bankId);
      } else {
        return prev.length < 4 ? [...prev, bankId] : prev;
      }
    });
  };

  const handleMetricToggle = (metricId: string) => {
    setSelectedMetrics(prev => {
      if (prev.includes(metricId)) {
        return prev.filter(id => id !== metricId);
      } else {
        return prev.length < 5 ? [...prev, metricId] : prev;
      }
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600 bg-green-50';
      case 'average': return 'text-yellow-600 bg-yellow-50';
      case 'poor': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good': return <Check className="h-4 w-4" />;
      case 'average': return <AlertCircle className="h-4 w-4" />;
      case 'poor': return <X className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm border-b border-white/20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/home" className="text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Building2 className="h-6 w-6 text-blue-600" />
                Compare Local Banks
              </h1>
              <p className="text-gray-600">Find the bank that fits your student life in France.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 pb-24 space-y-6">
        {/* Bank Selection */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg">Choose banks to compare</CardTitle>
            <p className="text-sm text-gray-600">Select 2-4 banks (currently {selectedBanks.length} selected)</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {banks.map((bank) => (
                <div
                  key={bank.id}
                  className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedBanks.includes(bank.id)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                  onClick={() => handleBankToggle(bank.id)}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-1">{bank.logo}</div>
                    <div className="text-sm font-medium">{bank.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Metric Selection */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg">Select comparison metrics</CardTitle>
            <p className="text-sm text-gray-600">Choose up to 5 metrics ({selectedMetrics.length}/5 selected)</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {metrics.map((metric) => (
                <div
                  key={metric.id}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50"
                >
                  <Checkbox
                    id={metric.id}
                    checked={selectedMetrics.includes(metric.id)}
                    onCheckedChange={() => handleMetricToggle(metric.id)}
                    disabled={!selectedMetrics.includes(metric.id) && selectedMetrics.length >= 5}
                  />
                  <label
                    htmlFor={metric.id}
                    className="flex items-center gap-2 text-sm font-medium cursor-pointer"
                  >
                    <span>{metric.icon}</span>
                    {metric.name}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Comparison Table */}
        {selectedBanks.length >= 2 && selectedMetrics.length > 0 && (
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-lg">Bank Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
                <table className="w-full min-w-[500px]">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 font-medium">Features</th>
                      {selectedBanks.map((bankId) => {
                        const bank = banks.find(b => b.id === bankId);
                        return (
                          <th key={bankId} className="text-center p-3 font-medium">
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-xl">{bank?.logo}</span>
                              <span className="text-sm">{bank?.name}</span>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {selectedMetrics.map((metricId) => {
                      const metric = metrics.find(m => m.id === metricId);
                      return (
                        <tr key={metricId} className="border-b hover:bg-gray-50">
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span>{metric?.icon}</span>
                              <span className="font-medium">{metric?.name}</span>
                            </div>
                          </td>
                          {selectedBanks.map((bankId) => {
                            const data = bankData[bankId]?.[metricId];
                            if (!data) {
                              return (
                                <td key={bankId} className="p-3 text-center">
                                  <Badge variant="outline">N/A</Badge>
                                </td>
                              );
                            }
                            return (
                              <td key={bankId} className="p-3 text-center">
                                <Badge className={getStatusColor(data.status)}>
                                  <span className="flex items-center gap-1">
                                    {getStatusIcon(data.status)}
                                    {data.value}
                                  </span>
                                </Badge>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download Comparison as PDF
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            Save This Comparison
          </Button>
        </div>

        {/* Legend */}
        <Card className="bg-white/60 backdrop-blur-sm shadow-md border-0">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-3">Legend</h3>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                <span>Good</span>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-yellow-600" />
                <span>Average</span>
              </div>
              <div className="flex items-center gap-2">
                <X className="h-4 w-4 text-red-600" />
                <span>Limited/Poor</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BankComparisonPage;
