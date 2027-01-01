import { Area, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/dates";
import type { ForecastPoint, SeriesPoint } from "@/lib/forecast";
import { formatRate } from "@/lib/money";

interface Row {
  date: string;
  actual?: number;
  forecast?: number;
  range?: [number, number];
}

/** Evenly spaced, round axis values that cover the whole range. */
function axisTicks(low: number, high: number): number[] {
  const rough = (high - low) / 4 || high * 0.01;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * power).find((s) => s >= rough)!;
  const first = Math.floor(low / step);
  const last = Math.ceil(high / step);
  return Array.from({ length: last - first + 1 }, (_, i) => (first + i) * step);
}

const ForecastChart = ({ pair, history, forecast }: { pair: string; history: SeriesPoint[]; forecast: ForecastPoint[] }) => {
  const last = history[history.length - 1];
  const rows: Row[] = [
    ...history.slice(0, -1).map((p) => ({ date: p.date, actual: p.value })),
    // The last published rate belongs to both lines, so they join up.
    { date: last.date, actual: last.value, forecast: last.value, range: [last.value, last.value] },
    ...forecast.map((p) => ({ date: p.date, forecast: p.value, range: [p.low, p.high] as [number, number] })),
  ];
  const values = [...history.map((p) => p.value), ...forecast.flatMap((p) => [p.low, p.high])];
  const ticks = axisTicks(Math.min(...values), Math.max(...values));

  return (
    <Card className="bg-card/80 backdrop-blur-sm shadow-lg border-0">
      <CardHeader className="pb-2 space-y-2">
        <CardTitle className="text-lg">{pair} Forecast</CardTitle>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <li className="flex items-center gap-1.5"><span className="w-5 border-t-2 border-primary" />Published rate</li>
          <li className="flex items-center gap-1.5"><span className="w-5 border-t-2 border-dashed border-primary" />Forecast</li>
          <li className="flex items-center gap-1.5"><span className="w-5 h-3 rounded-sm bg-primary/15" />Likely range</li>
        </ul>
      </CardHeader>
      <CardContent className="p-2 sm:p-4">
        <div className="h-64 sm:h-80" role="img" aria-label={`${pair} published rates and forecast. The same numbers are in the table below.`}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={rows} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="date" tickFormatter={(d) => formatDate(d, "MMM d")} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={{ stroke: "hsl(var(--border))" }} minTickGap={24} />
              <YAxis ticks={ticks} domain={[ticks[0], ticks[ticks.length - 1]]} interval={0} tickFormatter={formatRate} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} tickLine={false} axisLine={false} width={56} />
              <Tooltip
                cursor={{ stroke: "hsl(var(--muted-foreground))", strokeWidth: 1 }}
                content={({ active, payload }) => {
                  const row = active && (payload?.[0]?.payload as Row | undefined);
                  if (!row) return null;
                  return (
                    <div className="rounded-md border border-border bg-popover px-3 py-2 text-xs shadow-md">
                      <p className="text-muted-foreground">{formatDate(row.date)}</p>
                      <p className="text-sm font-semibold tabular-nums">{formatRate((row.actual ?? row.forecast)!)}</p>
                      {row.actual === undefined && row.range && (
                        <p className="text-muted-foreground tabular-nums">Likely {formatRate(row.range[0])} to {formatRate(row.range[1])}</p>
                      )}
                    </div>
                  );
                }}
              />
              <Area dataKey="range" stroke="none" fill="hsl(var(--primary))" fillOpacity={0.15} activeDot={false} isAnimationActive={false} />
              <Line dataKey="actual" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} activeDot={{ r: 5 }} isAnimationActive={false} />
              <Line dataKey="forecast" stroke="hsl(var(--primary))" strokeWidth={2} strokeDasharray="5 4" dot={false} activeDot={{ r: 5 }} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default ForecastChart;
