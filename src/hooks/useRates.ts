import { useQuery } from "@tanstack/react-query";
import { fetchRates } from "@/services/ratesService";

/** Rates change once per working day, so half-hourly checks are plenty. */
export const useRates = () =>
  useQuery({
    queryKey: ["rates"],
    queryFn: fetchRates,
    staleTime: 10 * 60_000,
    refetchInterval: 30 * 60_000,
    retry: 1,
  });
