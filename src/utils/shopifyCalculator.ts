// Shopify app subscriptions vs. a custom app. All amounts are US dollars.
// This module is shared by the interactive page and the build-time prerender.

export type Horizon = 12 | 24 | 36 | 60;

export interface AppRow {
  id: number;
  name: string;
  cost: string;
}

export interface CalculatorInput {
  apps: AppRow[];
  buildCost: string;
  maintenance: string;
  horizon: Horizon;
}

export interface CumulativeRow {
  month: number;
  apps: number;
  custom: number;
  /** App subscription total minus custom app total. Positive means custom costs less. */
  difference: number;
}

export interface CalculatorResult {
  monthlyApps: number;
  annualApps: number;
  monthlySavings: number;
  /** First whole month in which the custom app costs the same or less. Null = no break-even. */
  breakEvenMonth: number | null;
  cumulative: CumulativeRow[];
  totals: CumulativeRow;
}

export type Calculation =
  | { ok: true; result: CalculatorResult }
  | { ok: false; errors: Record<string, string> };

export const APP_BUILD_EXAMPLE = {
  buildCost: "6000",
  maintenance: "75",
  horizon: 36 as Horizon,
};

export function exampleInput(): CalculatorInput {
  return {
    apps: [
      { id: 1, name: "Example app 1", cost: "120" },
      { id: 2, name: "Example app 2", cost: "90" },
      { id: 3, name: "Example app 3", cost: "80" },
      { id: 4, name: "Example app 4", cost: "60" },
      { id: 5, name: "Example app 5", cost: "50" },
    ],
    ...APP_BUILD_EXAMPLE,
  };
}

const MAX_DOLLARS = 100000000;

/** Parse a non-negative dollar amount into cents. Empty optional values are zero. */
export function parseCents(value: string, optional = false): number | null {
  const v = value.trim();
  if (v === "") return optional ? 0 : null;
  if (!/^(\d+(\.\d{0,2})?|\.\d{1,2})$/.test(v)) return null;
  const [whole, fraction = ""] = v.split(".");
  const cents = Number(whole || "0") * 100 + Number(fraction.padEnd(2, "0"));
  if (!Number.isSafeInteger(cents) || cents > MAX_DOLLARS * 100) return null;
  return cents;
}

export function calculate(input: CalculatorInput): Calculation {
  const errors: Record<string, string> = {};
  let monthly = 0;

  input.apps.forEach((app, i) => {
    const name = app.name.trim();
    const cost = app.cost.trim();
    if (!name && !cost) return;
    const cents = parseCents(cost);
    if (cents === null) {
      errors["app-" + app.id] =
        "App " + (i + 1) + ": enter a monthly cost of $0 or more, with up to two decimal places.";
    } else {
      monthly += cents;
    }
  });

  const build = parseCents(input.buildCost);
  if (build === null) {
    errors.build = "Enter a one-time custom build cost of $0 or more, with up to two decimal places.";
  }
  const maintenance = parseCents(input.maintenance, true);
  if (maintenance === null) {
    errors.maintenance =
      "Enter a monthly maintenance and hosting cost of $0 or more, or leave it blank.";
  }
  if (![12, 24, 36, 60].includes(input.horizon)) {
    errors.horizon = "Choose a comparison period of 12, 24, 36 or 60 months.";
  }

  if (monthly > MAX_DOLLARS * 100) {
    errors.total = "The total monthly app cost must be $100,000,000 or less.";
  }

  if (Object.keys(errors).length > 0 || build === null || maintenance === null) {
    return { ok: false, errors };
  }

  const savings = monthly - maintenance;
  const breakEvenMonth = savings > 0 ? Math.ceil(build / savings) : null;

  const cumulative: CumulativeRow[] = [];
  for (let month = 0; month <= input.horizon; month++) {
    const apps = monthly * month;
    const custom = build + maintenance * month;
    cumulative.push({
      month,
      apps: apps / 100,
      custom: custom / 100,
      difference: (apps - custom) / 100,
    });
  }

  return {
    ok: true,
    result: {
      monthlyApps: monthly / 100,
      annualApps: (monthly * 12) / 100,
      monthlySavings: savings / 100,
      breakEvenMonth,
      cumulative,
      totals: cumulative[cumulative.length - 1],
    },
  };
}

export function formatUsd(value: number): string {
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Math.abs(value % 1) === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value));
  return (value < 0 ? "-" : "") + formatted;
}

export function breakEvenText(result: CalculatorResult): string {
  if (result.breakEvenMonth === null) return "No break-even";
  if (result.breakEvenMonth === 0) return "Immediately (month 0)";
  return "Month " + result.breakEvenMonth.toLocaleString("en-US");
}

export function breakEvenExplanation(result: CalculatorResult, horizon: number): string {
  if (result.breakEvenMonth === null) {
    return "The custom app's monthly maintenance and hosting cost is equal to or greater than your monthly app spending, so there are no monthly savings to recover the build cost.";
  }
  if (result.breakEvenMonth === 0) {
    return "The one-time build cost is $0 and the custom app costs less each month, so the custom option starts out no more expensive.";
  }
  const base =
    "Month " +
    result.breakEvenMonth.toLocaleString("en-US") +
    " is the first full month in which the custom app's cumulative cost is equal to or lower than the app subscriptions.";
  return result.breakEvenMonth > horizon
    ? base + " This is after the " + horizon + "-month period selected above."
    : base;
}
