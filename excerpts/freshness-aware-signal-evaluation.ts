// Sanitized, representative excerpt. The production repository is private.
// Context: "1. Freshness-aware signal evaluation" in README.md

type EvaluationInput = {
  forecast: { probability: number; confidence: number; observedAt: Date };
  market: { probability: number; liquidityUsd: number; observedAt: Date };
  closesAt: Date;
};

export function evaluateCandidate(input: EvaluationInput, now: Date) {
  const forecastAgeMs = now.getTime() - input.forecast.observedAt.getTime();
  const marketAgeMs = now.getTime() - input.market.observedAt.getTime();
  const expiresInMs = input.closesAt.getTime() - now.getTime();
  const edge = input.forecast.probability - input.market.probability;

  if (forecastAgeMs > FORECAST_TTL_MS) return { state: "stale_forecast" };
  if (marketAgeMs > QUOTE_TTL_MS) return { state: "stale_market" };
  if (expiresInMs <= MIN_EXECUTION_WINDOW_MS) return { state: "too_late" };
  if (input.market.liquidityUsd < MIN_LIQUIDITY_USD) return { state: "thin_market" };
  if (input.forecast.confidence < MIN_CONFIDENCE) return { state: "low_confidence" };

  return { state: "eligible", direction: edge >= 0 ? "yes" : "no", edge };
}
