import { existsSync, readFileSync, writeFileSync } from "node:fs";

const MANIFEST_PATH = ".lighthouseci/reports/manifest.json";
const BASELINE_PATH = "lighthouse-baseline.json";

/** Lighthouse scores of the same build drift by a few points between runs. */
const SCORE_NOISE_POINTS = 3;

type ManifestEntry = {
  url: string;
  isRepresentativeRun: boolean;
  jsonPath: string;
  summary: Record<string, number>;
};

type LighthouseResult = {
  audits: {
    "resource-summary": {
      details: { items: { resourceType: string; transferSize: number }[] };
    };
  };
};

/** Scores are 0–100, sizes are bytes. */
type PageMetrics = Record<string, number>;
type Baseline = Record<string, PageMetrics>;

function readJson<T>(path: string): T {
  return JSON.parse(readFileSync(path, "utf8")) as T;
}

function measure(entry: ManifestEntry): PageMetrics {
  const result = readJson<LighthouseResult>(entry.jsonPath);
  const script = result.audits["resource-summary"].details.items.find(
    (item) => item.resourceType === "script",
  );

  const metrics: PageMetrics = { "script-bytes": script?.transferSize ?? 0 };
  for (const [category, score] of Object.entries(entry.summary)) {
    metrics[category] = Math.round(score * 100);
  }
  return metrics;
}

/** Keeps the committed score unless the change is bigger than run-to-run noise. */
function settle(measured: PageMetrics, committed: PageMetrics = {}): PageMetrics {
  const settled: PageMetrics = {};
  for (const [metric, value] of Object.entries(measured).sort(([a], [b]) => a.localeCompare(b))) {
    const previous = committed[metric];
    const isNoise =
      metric !== "script-bytes" &&
      previous !== undefined &&
      Math.abs(value - previous) < SCORE_NOISE_POINTS;
    settled[metric] = isNoise ? previous : value;
  }
  return settled;
}

const committed: Baseline = existsSync(BASELINE_PATH) ? readJson<Baseline>(BASELINE_PATH) : {};
const baseline: Baseline = {};

const medianRuns = readJson<ManifestEntry[]>(MANIFEST_PATH)
  .filter((entry) => entry.isRepresentativeRun)
  .sort((a, b) => a.url.localeCompare(b.url));

for (const entry of medianRuns) {
  const page = new URL(entry.url).pathname;
  baseline[page] = settle(measure(entry), committed[page]);
}

writeFileSync(BASELINE_PATH, `${JSON.stringify(baseline, null, 2)}\n`);
