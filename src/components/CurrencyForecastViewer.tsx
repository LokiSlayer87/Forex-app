
import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import ForecastHeader from "./forecast/ForecastHeader";
import ForecastForm from "./forecast/ForecastForm";
import ForecastChart from "./forecast/ForecastChart";
import ForecastTable from "./forecast/ForecastTable";
import BottomNavigation from "./forecast/BottomNavigation";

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

  // Set up real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('forecast-updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'Forecast_Results'
        },
        () => {
          // Refetch data when changes occur
          if (selectedPair && startDate && endDate) {
            fetchForecastData();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedPair, startDate, endDate]);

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

  const fetchForecastData = async () => {
    if (!selectedPair || !startDate || !endDate) return;

    try {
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
          description: "No forecast data available for the selected criteria.",
        });
      }
    } catch (error) {
      console.error('Error fetching forecast data:', error);
      toast({
        title: "Error",
        description: "Failed to fetch forecast data. Please try again.",
        variant: "destructive",
      });
    }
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
      await fetchForecastData();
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <ForecastHeader />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ForecastForm
            selectedPair={selectedPair}
            setSelectedPair={setSelectedPair}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            minDateString={minDateString}
          />
          
          <ForecastChart data={forecastData} />
        </div>

        <ForecastTable data={forecastData} />
      </div>

      <BottomNavigation />
    </div>
  );
};

export default CurrencyForecastViewer;
