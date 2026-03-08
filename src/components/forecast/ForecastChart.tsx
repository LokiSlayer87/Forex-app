
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ForecastData {
  id: number;
  date: string;
  value: number;
  currency: string;
}

interface ForecastChartProps {
  data: ForecastData[];
}

const ForecastChart = ({ data }: ForecastChartProps) => {
  const chartData = data.map((item) => ({
    date: new Date(item.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    }),
    value: item.value,
    fullDate: item.date
  }));

  if (data.length === 0) {
    return (
      <Card className="bg-card/80 backdrop-blur-sm shadow-md border-0 h-full">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Forecast Chart</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground flex flex-col justify-center min-h-[250px]">
            <p className="text-base mb-2">No data to display in chart.</p>
            <p className="text-sm">Submit a forecast request to see the chart.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Calculate dynamic Y-axis domain for better variation visibility
  const values = chartData.map(item => item.value);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const range = maxValue - minValue;
  const padding = range * 0.1; // 10% padding
  
  // Set domain with padding to show variations more prominently
  const yAxisDomain = [
    Math.max(0, minValue - padding),
    maxValue + padding
  ];

  return (
    <Card className="bg-card/80 backdrop-blur-sm shadow-md border-0 h-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Forecast Chart</CardTitle>
        {data.length > 0 && (
          <p className="text-sm text-muted-foreground">
            {data[0].currency} Exchange Rate Predictions
          </p>
        )}
      </CardHeader>
      <CardContent className="p-4">
        <div className="h-64 sm:h-72 lg:h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={chartData}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 11, fill: '#6b7280' }}
                angle={-45}
                textAnchor="end"
                height={60}
                interval={0}
              />
              <YAxis 
                tick={{ fontSize: 11, fill: '#6b7280' }}
                domain={yAxisDomain}
                tickFormatter={(value) => value.toFixed(4)}
                width={80}
              />
              <Tooltip 
                formatter={(value: number) => [value.toFixed(6), 'Exchange Rate']}
                labelFormatter={(label, payload) => {
                  if (payload && payload[0]) {
                    return new Date(payload[0].payload.fullDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    });
                  }
                  return label;
                }}
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#2563eb" 
                strokeWidth={3}
                dot={{ fill: '#2563eb', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7, stroke: '#2563eb', strokeWidth: 2, fill: '#ffffff' }}
                connectNulls={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        {data.length > 0 && (
          <div className="mt-4 text-xs text-muted-foreground text-center">
            Range: {minValue.toFixed(6)} - {maxValue.toFixed(6)}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ForecastChart;
