// Sanitized, representative excerpt. The production repository is private.
// Context: "Public signal contract" in README.md

type MarketSignal = {
  id: string;
  handle: string;
  marketId: string;
  direction: "yes" | "no";
  marketProbability: number;
  estimatedProbability: number;
  expectedValue: number;
  confidence: number;
  observedAt: string;
  expiresAt: string;
};
