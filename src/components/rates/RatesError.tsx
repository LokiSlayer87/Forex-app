import { RefreshCw, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const RatesError = ({ onRetry, retrying }: { onRetry: () => void; retrying: boolean }) => (
  <Card className="bg-card/80 border-0 shadow-lg">
    <CardContent className="py-12 flex flex-col items-center text-center gap-3">
      <WifiOff className="h-8 w-8 text-muted-foreground" />
      <div>
        <p className="font-semibold">Exchange rates aren't available right now</p>
        <p className="text-sm text-muted-foreground">Check your connection, then try again.</p>
      </div>
      <Button variant="outline" onClick={onRetry} disabled={retrying}>
        <RefreshCw className={`h-4 w-4 mr-2 ${retrying ? "animate-spin" : ""}`} />Try again
      </Button>
    </CardContent>
  </Card>
);

export default RatesError;
