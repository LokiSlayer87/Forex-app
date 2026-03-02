
import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import ForecastHeader from "./forecast/ForecastHeader";
import ForecastForm from "./forecast/ForecastForm";
import ForecastChart from "./forecast/ForecastChart";
import ForecastTable from "./forecast/ForecastTable";
import BottomNavigation from "./forecast/BottomNavigation";
import { Card, CardContent } from "@/components/ui/card";
import { Loader } from "lucide-react";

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
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  // Calculate minimum date (6 months ago) and set current date as default end date
  const minDate = new Date();
  minDate.setMonth(minDate.getMonth() - 6);
  const minDateString = minDate.toISOString().split('T')[0];
  
  const currentDate = new Date().toISOString().split('T')[0];

  // Set default end date to current date on component mount
  useEffect(() => {
    setEndDate(currentDate);
  }, [currentDate]);

  // Load existing forecast data on component mount with improved performance
  useEffect(() => {
    const loadData = async () => {
      if (selectedPair) {
        await loadExistingForecastData();
      }
    };
    loadData();
  }, [selectedPair]);

  // Optimized real-time subscription with better error handling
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
        (payload) => {
          console.log('Real-time update received:', payload);
          // Only refresh if we have filters set or if it's relevant to current selection
          if (selectedPair) {
            loadExistingForecastData();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedPair]);

  // Optimized processing status monitoring
  useEffect(() => {
    if (!isProcessing || !selectedPair) return;

    const checkProcessingStatus = async () => {
      try {
        const { data, error } = await (supabase as any)
          .from('UserInputs')
          .select('*')
          .eq('currency', selectedPair)
          .eq('startdate', startDate)
          .eq('enddate', endDate)
          .eq('processed', true)
          .order('id', { ascending: false })
          .limit(1);

        if (error) {
          console.error('Error checking processing status:', error);
          return;
        }

        if (data && data.length > 0) {
          console.log('Processing completed, fetching results...');
          setIsProcessing(false);
          await fetchForecastData();
        }
      } catch (error) {
        console.error('Error in checkProcessingStatus:', error);
      }
    };

    const interval = setInterval(checkProcessingStatus, 3000);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      if (isProcessing) {
        setIsProcessing(false);
        toast({
          title: "Processing Complete",
          description: "Showing available forecast data.",
        });
        loadExistingForecastData();
      }
    }, 60000); // Reduced to 1 minute

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isProcessing, selectedPair, startDate, endDate]);

  const loadExistingForecastData = async () => {
    if (!selectedPair) return;
    
    try {
      const { data, error } = await (supabase as any)
        .from('Forecast_Results')
        .select('*')
        .eq('currency', selectedPair)
        .order('date', { ascending: false })
        .limit(10);

      if (error) {
        throw error;
      }

      // Sort by date ascending for proper chart display
      const sortedData = (data || []).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      setForecastData(sortedData);
      
      if (sortedData && sortedData.length > 0) {
        console.log(`Loaded ${sortedData.length} existing forecast records for ${selectedPair}`);
      }
    } catch (error) {
      console.error('Error loading existing forecast data:', error);
      toast({
        title: "Data Loading Error",
        description: "Unable to load forecast data. Please try again.",
        variant: "destructive",
      });
    }
  };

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
      const { data, error } = await (supabase as any)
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
      
      if (data && data.length > 0) {
        toast({
          title: "Prediction Complete",
          description: `Found ${data.length} forecast results for ${selectedPair}.`,
        });
      } else {
        toast({
          title: "No Results Found",
          description: "No forecast data found for the selected criteria. Showing existing results.",
          variant: "destructive",
        });
        await loadExistingForecastData();
      }
    } catch (error) {
      console.error('Error fetching forecast data:', error);
      toast({
        title: "Error",
        description: "Failed to fetch forecast data. Showing existing results.",
        variant: "destructive",
      });
      await loadExistingForecastData();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const { error: insertError } = await (supabase as any)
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
        title: "Prediction Started",
        description: "Your forecast request has been submitted. Processing will begin shortly.",
      });

      setIsProcessing(true);
      setForecastData([]);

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

      {/* Main Content - Improved responsive design */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6 mb-6">
          <div className="w-full">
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
          </div>
          
          <div className="w-full">
            {isProcessing ? (
              <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0 h-full">
                <CardContent className="p-6 lg:p-8 text-center flex flex-col justify-center h-full min-h-[300px]">
                  <Loader className="h-12 w-12 animate-spin mx-auto mb-4 text-blue-600" />
                  <h3 className="text-lg font-semibold mb-2">Processing Prediction</h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    Your forecast is being generated. This may take a few moments...
                  </p>
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-sm text-blue-700">
                      Currency: <span className="font-semibold">{selectedPair}</span>
                    </p>
                    <p className="text-sm text-blue-700">
                      Period: {startDate} to {endDate}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <ForecastChart data={forecastData} />
            )}
          </div>
        </div>

        <div className="w-full">
          <ForecastTable data={forecastData} />
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
};

export default CurrencyForecastViewer;
