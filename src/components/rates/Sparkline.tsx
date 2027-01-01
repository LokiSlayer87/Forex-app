import { formatDate } from "@/lib/dates";
import { formatRate } from "@/lib/money";
import type { RatePoint } from "@/services/ratesService";
import { Line, LineChart, ResponsiveContainer, Tooltip, YAxis } from "recharts";

const Sparkline = ({ points, currency }: { points: RatePoint[]; currency: string }) => (
  <div className="h-20" role="img" aria-label={`${currency} over the last ${points.length} working days`}>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={points} margin={{ top: 6, right: 6, bottom: 6, left: 6 }}>
        <YAxis hide domain={["dataMin", "dataMax"]} />
        <Tooltip
          cursor={{ stroke: "hsl(var(--border))" }}
          content={({ active, payload }) => {
            const point = active && (payload?.[0]?.payload as RatePoint | undefined);
            return point ? (
              <div className="rounded-md border border-border bg-popover px-2 py-1 text-xs shadow-md">
                <span className="font-semibold tabular-nums">{formatRate(point.value)}</span>
                <span className="text-muted-foreground"> · {formatDate(point.date, "MMM d")}</span>
              </div>
            ) : null;
          }}
        />
        <Line type="linear" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} activeDot={{ r: 4 }} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default Sparkline;
