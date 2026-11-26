// Sanitized, representative excerpt. The production repository is private.
// Context: "3. Auditable UI state instead of silent fallbacks" in README.md

type MetricState<T> =
  | { status: "ready"; value: T; observedAt: string; source: string }
  | { status: "stale"; lastValue: T; observedAt: string; source: string }
  | { status: "unavailable"; reason: "provider" | "unsupported" | "empty" };

function MarketProbability({ metric }: { metric: MetricState<number> }) {
  if (metric.status === "unavailable") return <Unavailable reason={metric.reason} />;
  return (
    <Metric
      value={formatPercent(metric.status === "ready" ? metric.value : metric.lastValue)}
      source={metric.source}
      timestamp={metric.observedAt}
      stale={metric.status === "stale"}
    />
  );
}
