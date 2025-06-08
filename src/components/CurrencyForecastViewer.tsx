import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Bell, ArrowLeft, TrendingUp, Calendar, Building2, BookOpen } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface ForecastData {
  id: number;
  date: string;
  value: number;
  currency: string;
}

const CurrencyForecastViewer = () => {
  const [selectedPair, setSelectedPair] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [forecastData, setForecastData] = useState<ForecastData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Calculate minimum date (6 months ago)
  const minDate = new Date();
  minDate.setMonth(minDate.getMonth() - 6);
  const minDateString = minDate.toISOString().split('T')[0];

  const currencyPairs = [
    { value: "EURINR", label: "EUR/INR" },
    { value: "EURUSD", label: "EUR/USD" },
    { value: "EURCNH", label: "EUR/CNH" },
    { value: "EURJPY", label: "EUR/JPY" }
  ];

  const validateForm = () => {
    if (!selectedPair) {
      toast({
        title: "Missing Information",
        description: "Please select a currency pair.",
        variant: "destructive",
      });
      return false;
    }

    if (!startDate || !endDate) {
      toast({
        title: "Missing Information",
        description: "Please select both start and end dates.",
        variant: "destructive",
      });
      return false;
    }

    if (new Date(endDate) <= new Date(startDate)) {
      toast({
        title: "Invalid Date Range",
        description: "End date must be after start date.",
        variant: "destructive",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Insert into UserInputs table
      const { error: insertError } = await supabase
        .from('UserInputs')
        .insert({
          currency: selectedPair,
          startdate: startDate,
          enddate: endDate,
          processed: false
        });

      if (insertError) {
        throw insertError;
      }

      toast({
        title: "Request Submitted",
        description: "Your forecast request has been submitted successfully.",
      });

      // Fetch existing forecast data
      const { data, error } = await supabase
        .from('Forecast_Results')
        .select('*')
        .eq('currency', selectedPair)
        .gte('date', startDate)
        .lte('date', endDate)
        .order('date', { ascending: true });

      if (error) {
        throw error;
      }

      setForecastData(data || []);
      
      if (!data || data.length === 0) {
        toast({
          title: "No Data Found",
          description: "No forecast data available for the selected criteria. Your request has been queued for processing.",
        });
      }
    } catch (error) {
      console.error('Error submitting forecast request:', error);
      toast({
        title: "Error",
        description: "Failed to submit forecast request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatValue = (value: number) => {
    return value.toFixed(4);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/home" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <Bell className="h-6 w-6 text-gray-700" />
          </div>
          <div className="mt-4">
            <h1 className="text-2xl font-bold text-blue-600">Currency Forecast Viewer</h1>
            <p className="text-gray-600 text-sm mt-1">
              View predicted exchange rates between two currencies over a selected date range.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Forecast Parameters</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="currency-pair">Select Currency Pair</Label>
                  <Select value={selectedPair} onValueChange={setSelectedPair}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose currency pair" />
                    </SelectTrigger>
                    <SelectContent>
                      {currencyPairs.map((pair) => (
                        <SelectItem key={pair.value} value={pair.value}>
                          {pair.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="start-date">From Date</Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    min={minDateString}
                    max={endDate}
                  />
                </div>

                <div>
                  <Label htmlFor="end-date">To Date</Label>
                  <Input
                    id="end-date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    min={startDate}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Submitting..." : "View Predictions"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Results Table */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Forecast Results</CardTitle>
            </CardHeader>
            <CardContent>
              {forecastData.length > 0 ? (
                <div className="overflow-auto max-h-96">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>📅 Date</TableHead>
                        <TableHead>💱 Currency Pair</TableHead>
                        <TableHead>📈 Predicted Value</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {forecastData.map((row) => (
                        <TableRow key={row.id}>
                          <TableCell>{formatDate(row.date)}</TableCell>
                          <TableCell>{row.currency}</TableCell>
                          <TableCell className="font-mono">
                            {formatValue(row.value)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No forecast data to display.</p>
                  <p className="text-sm">Select parameters and click "View Predictions" to see results.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-white/20">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex justify-around">
            <Link to="/home" className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
              </div>
              <span className="text-xs text-gray-600">Home</span>
            </Link>
            
            <Link to="/dashboard" className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">Rates</span>
            </Link>
            
            <Link to="/tuition-scheduler" className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">Payments</span>
            </Link>
            
            <Link to="/bank-comparison" className="flex flex-col items-center gap-1">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Building2 className="w-4 h-4 text-blue-600" />
              </div>
              <span className="text-xs text-blue-600">Forecast</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyForecastViewer;
