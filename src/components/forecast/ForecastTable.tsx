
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
    return value.toFixed(6);
  };

  return (
    <Card className="bg-card/80 backdrop-blur-sm shadow-md border-0 w-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Forecast Results</CardTitle>
        {data.length > 0 && (
          <p className="text-sm text-muted-foreground">
            Showing {data.length} forecast entries
          </p>
        )}
      </CardHeader>
      <CardContent className="p-4">
        {data.length > 0 ? (
          <div className="overflow-x-auto">
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader className="sticky top-0 bg-card/90 backdrop-blur-sm">
                  <TableRow>
                    <TableHead className="text-left font-semibold">📅 Date</TableHead>
                    <TableHead className="text-left font-semibold">💱 Currency Pair</TableHead>
                    <TableHead className="text-right font-semibold">📈 Predicted Value</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.map((row) => (
                    <TableRow key={row.id} className="hover:bg-muted/50 transition-colors">
                      <TableCell className="py-3">{formatDate(row.date)}</TableCell>
                      <TableCell className="py-3">
                        <span className="font-medium text-primary">{row.currency}</span>
                      </TableCell>
                      <TableCell className="font-mono text-right py-3">
                        {formatValue(row.value)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <div className="mb-4">
              <svg className="mx-auto h-12 w-12 text-muted-foreground/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <p className="text-base mb-2">No forecast data to display.</p>
            <p className="text-sm">Select parameters and click "View Predictions" to see results.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ForecastTable;
