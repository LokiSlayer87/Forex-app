import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/dates";
import type { ForecastPoint } from "@/lib/forecast";
import { formatRate } from "@/lib/money";

const ForecastTable = ({ pair, forecast }: { pair: string; forecast: ForecastPoint[] }) => (
  <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
    <CardHeader className="pb-2">
      <CardTitle className="text-lg">Forecast Results</CardTitle>
      <p className="text-sm text-muted-foreground">{pair}, working days only</p>
    </CardHeader>
    <CardContent className="p-2 sm:p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Predicted</TableHead>
            <TableHead className="text-right">Likely range</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {forecast.map((row) => (
            <TableRow key={row.date}>
              <TableCell className="py-3 whitespace-nowrap">{formatDate(row.date, "EEE, MMM d")}</TableCell>
              <TableCell className="py-3 text-right font-semibold tabular-nums">{formatRate(row.value)}</TableCell>
              <TableCell className="py-3 text-right text-muted-foreground tabular-nums whitespace-nowrap">{formatRate(row.low)} – {formatRate(row.high)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </CardContent>
  </Card>
);

export default ForecastTable;
