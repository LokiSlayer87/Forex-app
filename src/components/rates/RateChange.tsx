import { Minus, TrendingDown, TrendingUp } from "lucide-react";

const RateChange = ({ change }: { change: number }) => {
  const rounded = Number(change.toFixed(2));
  const [Icon, className] =
    rounded > 0 ? [TrendingUp, "text-green-700 bg-green-50"]
    : rounded < 0 ? [TrendingDown, "text-destructive bg-destructive/10"]
    : [Minus, "text-muted-foreground bg-muted"];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${className}`}>
      <Icon className="h-3 w-3" />{rounded > 0 ? "+" : ""}{rounded.toFixed(2)}%
    </span>
  );
};

export default RateChange;
