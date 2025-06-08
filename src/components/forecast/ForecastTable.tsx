
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface ForecastData {
  id: number;
  date: string;
  value: number;
  currency: string;
}

interface ForecastTableProps {
  data: ForecastData[];
}

const ForecastTable = ({ data }: ForecastTableProps) => {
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
    <Card className="bg-white/80 backdrop-blur-sm shadow-md border-0">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Forecast Results</CardTitle>
      </CardHeader>
      <CardContent>
        {data.length > 0 ? (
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
                {data.map((row) => (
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
  );
};

export default ForecastTable;
