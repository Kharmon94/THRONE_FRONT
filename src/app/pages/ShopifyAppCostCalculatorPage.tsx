import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  CopySections,
  FinalCallCta,
  PageHeading,
  PublicPageShell,
  pageBody,
  pageCard,
  pageH2,
  pageLink,
} from "../components/PublicPageParts";
import {
  CALCULATOR_ASSUMPTIONS,
  CALCULATOR_DISCLAIMER,
  CALCULATOR_GUIDE,
  CALCULATOR_INTRO,
  CALCULATOR_META,
  EXAMPLE_NOTICE,
  SHOPIFY_ARTICLE,
  SHOPIFY_ARTICLE_TITLE,
} from "../../config/publicPages";
import {
  breakEvenExplanation,
  breakEvenText,
  calculate,
  exampleInput,
  formatUsd,
  type CalculatorInput,
  type CalculatorResult,
  type Horizon,
} from "../../utils/shopifyCalculator";

const inputStyle: CSSProperties = {
  background: "#0b0a1f",
  border: "1px solid rgba(243,243,245,0.4)",
  borderRadius: "10px",
  color: "#f3f3f5",
  fontFamily: "var(--font-ui)",
  fontSize: "1rem",
  padding: "10px 12px",
  minHeight: "44px",
  width: "100%",
  minWidth: 0,
};
const labelStyle: CSSProperties = { display: "block", marginBottom: "6px", fontSize: "0.9rem", fontWeight: 600, color: "#f3f3f5" };
const hintStyle: CSSProperties = { color: "var(--brand-muted)", fontSize: "0.85rem", lineHeight: 1.6, marginTop: "6px" };

function CostChart({ result }: { result: CalculatorResult }) {
  const rows = result.cumulative;
  const last = rows[rows.length - 1];
  const max = Math.max(1, ...rows.map((r) => Math.max(r.apps, r.custom)));
  const x = (m: number) => 12 + (m / last.month) * 616;
  const y = (v: number) => 208 - (v / max) * 188;
  const points = (key: "apps" | "custom") => rows.map((r) => x(r.month) + "," + y(r[key]).toFixed(2)).join(" ");
  return (
    <figure className="mt-6">
      <svg viewBox="0 0 640 230" className="w-full h-auto block" role="img" aria-label={
        "Cumulative cost chart over " + last.month + " months. Final app subscription cost " +
        formatUsd(last.apps) + "; final custom app cost " + formatUsd(last.custom) + ". Values are listed in the table below."
      }>
        <line x1="12" y1="208" x2="628" y2="208" stroke="rgba(243,243,245,0.4)" />
        <polyline points={points("apps")} fill="none" stroke="#f3f3f5" strokeWidth="3" strokeDasharray="9 6" />
        <polyline points={points("custom")} fill="none" stroke="#F0D060" strokeWidth="3" />
      </svg>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-2" style={hintStyle}>
        <span>Month 0 to month {last.month}</span>
        <span><span aria-hidden="true">┄ </span>Shopify app subscriptions</span>
        <span style={{ color: "#F0D060" }}><span aria-hidden="true">━ </span>Custom app</span>
      </figcaption>
    </figure>
  );
}

export function ShopifyAppCostCalculatorPage() {
  const [input, setInput] = useState<CalculatorInput>(exampleInput);
  const nextId = useRef(6);
  const [focus, setFocus] = useState<{ id: string } | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const calculation = useMemo(() => calculate(input), [input]);

  useEffect(() => {
    if (focus) document.getElementById(focus.id)?.focus();
  }, [focus]);

  const updateApp = (id: number, field: "name" | "cost", value: string) => {
    setInput((prev) => ({
      ...prev,
      apps: prev.apps.map((a) => (a.id === id ? { ...a, [field]: value } : a)),
    }));
  };

  const addApp = () => {
    const id = nextId.current++;
    setInput((prev) => ({ ...prev, apps: [...prev.apps, { id, name: "", cost: "" }] }));
    setAnnouncement("App row added.");
    setFocus({ id: "calc-app-name-" + id });
  };

  const removeApp = (id: number) => {
    const index = input.apps.findIndex((a) => a.id === id);
    const remaining = input.apps.filter((a) => a.id !== id);
    setInput((prev) => ({ ...prev, apps: prev.apps.filter((a) => a.id !== id) }));
    const neighbor = remaining[index] || remaining[index - 1];
    setFocus({ id: neighbor ? "calc-app-name-" + neighbor.id : "calc-add-app" });
    setAnnouncement("App row removed.");
  };

  const clearAll = () => {
    const id = nextId.current++;
    setInput((prev) => ({
      apps: [{ id, name: "", cost: "" }],
      buildCost: "",
      maintenance: "",
      horizon: prev.horizon,
    }));
    setAnnouncement("All cost values cleared.");
    setFocus({ id: "calc-app-name-" + id });
  };

  const restore = () => {
    const fresh = exampleInput();
    fresh.apps = fresh.apps.map((a) => ({ ...a, id: nextId.current++ }));
    setInput(fresh);
    setAnnouncement("Example values restored.");
  };

  const errors = calculation.ok ? {} : calculation.errors;
  const result = calculation.ok ? calculation.result : null;

  return (
    <PublicPageShell wide>
      <PageHeading
        meta={CALCULATOR_META}
        intro={[CALCULATOR_INTRO]}
      />
      <p className="mt-4" style={pageBody}>
        Prefer to read the background first? See{" "}
        <a href={SHOPIFY_ARTICLE} style={pageLink}>{SHOPIFY_ARTICLE_TITLE}</a>.
      </p>

      <div className="mt-8 p-4 sm:p-5 rounded-2xl" id="calc-example-notice" style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.3)" }}>
        <p style={pageBody}>{EXAMPLE_NOTICE}</p>
      </div>

      <section aria-labelledby="calc-inputs-title" className="mt-8 p-4 sm:p-6 rounded-2xl" style={pageCard}>
        <h2 id="calc-inputs-title" className="font-display" style={pageH2}>Enter your costs</h2>
        <p id="calc-money-help" className="mt-3" style={pageBody}>
          Enter all costs in US dollars, for example 49 or 49.99. Use numbers only, without a dollar sign or commas. Results update as you type.
        </p>

        <fieldset className="mt-6 min-w-0" aria-describedby="calc-apps-help">
          <legend className="font-display" style={{ fontSize: "1.35rem" }}>Shopify app subscriptions to replace</legend>
          <p id="calc-apps-help" style={hintStyle}>
            Add one row per app. The app name is optional; enter its monthly cost. Completely empty rows are ignored.
          </p>
          <ul className="mt-4 space-y-4">
            {input.apps.map((app, i) => (
              <li key={app.id} className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-start rounded-xl p-3" style={{ border: "1px solid rgba(243,243,245,0.12)" }}>
                <div className="min-w-0">
                  <label htmlFor={"calc-app-name-" + app.id} style={labelStyle}>App {i + 1} name (optional)</label>
                  <input
                    id={"calc-app-name-" + app.id}
                    type="text"
                    value={app.name}
                    maxLength={100}
                    onChange={(e) => updateApp(app.id, "name", e.target.value)}
                    style={inputStyle}
                  />
                </div>
                <div className="min-w-0">
                  <label htmlFor={"calc-app-cost-" + app.id} style={labelStyle}>App {i + 1} monthly cost (USD)</label>
                  <input
                    id={"calc-app-cost-" + app.id}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={app.cost}
                    onChange={(e) => updateApp(app.id, "cost", e.target.value)}
                    aria-invalid={errors["app-" + app.id] ? true : undefined}
                    aria-describedby={"calc-money-help" + (errors["app-" + app.id] ? " calc-errors" : "")}
                    style={inputStyle}
                  />
                </div>
                <button
                  type="button"
                  className="brand-btn-ghost sm:mt-7"
                  style={{ cursor: "pointer", padding: "10px 14px" }}
                  onClick={() => removeApp(app.id)}
                  aria-label={"Remove app " + (i + 1) + (app.name.trim() ? " (" + app.name.trim() + ")" : "")}
                >
                  <Trash2 size={16} aria-hidden="true" /> Remove
                </button>
              </li>
            ))}
          </ul>
          {input.apps.length === 0 && (
            <p className="mt-4" style={pageBody}>No apps added. Monthly app spending is $0.</p>
          )}
          <button id="calc-add-app" type="button" className="brand-btn-ghost mt-4" style={{ cursor: "pointer" }} onClick={addApp}>
            <Plus size={16} aria-hidden="true" /> Add another app
          </button>
        </fieldset>

        <fieldset className="mt-8 min-w-0">
          <legend className="font-display" style={{ fontSize: "1.35rem" }}>Custom app and comparison period</legend>
          <div className="mt-4 grid gap-x-5 gap-y-5 sm:grid-cols-3 sm:grid-rows-[auto_auto_auto] sm:gap-y-0">
            <div className="min-w-0 grid sm:row-span-3 sm:grid-rows-subgrid">
              <label htmlFor="calc-build" style={labelStyle}>One-time custom build cost (USD)</label>
              <input
                id="calc-build"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                required
                value={input.buildCost}
                onChange={(e) => setInput((p) => ({ ...p, buildCost: e.target.value }))}
                aria-invalid={errors.build ? true : undefined}
                aria-describedby={"calc-build-help" + (errors.build ? " calc-errors" : "")}
                style={inputStyle}
              />
              <p id="calc-build-help" style={hintStyle}>Enter your own estimate or a figure from a quote you have received.</p>
            </div>
            <div className="min-w-0 grid sm:row-span-3 sm:grid-rows-subgrid">
              <label htmlFor="calc-maintenance" style={labelStyle}>Monthly maintenance and hosting (USD, optional)</label>
              <input
                id="calc-maintenance"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                value={input.maintenance}
                onChange={(e) => setInput((p) => ({ ...p, maintenance: e.target.value }))}
                aria-invalid={errors.maintenance ? true : undefined}
                aria-describedby={"calc-maintenance-help" + (errors.maintenance ? " calc-errors" : "")}
                style={inputStyle}
              />
              <p id="calc-maintenance-help" style={hintStyle}>Ongoing cost of the custom app. Leave blank to count it as $0.</p>
            </div>
            <div className="min-w-0 grid sm:row-span-3 sm:grid-rows-subgrid">
              <label htmlFor="calc-horizon" style={labelStyle}>Comparison period</label>
              <select
                id="calc-horizon"
                value={input.horizon}
                onChange={(e) => setInput((p) => ({ ...p, horizon: Number(e.target.value) as Horizon }))}
                style={inputStyle}
              >
                {[12, 24, 36, 60].map((m) => <option key={m} value={m}>{m} months</option>)}
              </select>
              <p id="calc-horizon-help" style={hintStyle}>How far ahead to compare cumulative costs.</p>
            </div>
          </div>
        </fieldset>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="brand-btn-ghost" style={{ cursor: "pointer" }} onClick={clearAll}>Clear all values</button>
          <button type="button" className="brand-btn-ghost" style={{ cursor: "pointer" }} onClick={restore}>Restore example values</button>
        </div>
        <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
      </section>

      <section aria-labelledby="calc-results-title" className="mt-10">
        <h2 id="calc-results-title" className="font-display" style={pageH2}>Estimated comparison</h2>
        <div aria-live="polite" aria-atomic="false">
          {!calculation.ok ? (
            <div id="calc-errors" className="mt-4 p-4 rounded-xl" style={{ border: "1px solid #fca5a5", color: "#fecaca" }}>
              <p style={{ fontWeight: 600 }}>Check the following to see your estimate:</p>
              <ul className="mt-2 list-disc pl-6 space-y-1">
                {Object.entries(calculation.errors).map(([key, message]) => <li key={key}>{message}</li>)}
              </ul>
            </div>
          ) : result && (
            <>
              <dl className="mt-5 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Total monthly app spend", formatUsd(result.monthlyApps)],
                  ["Total annual app spend", formatUsd(result.annualApps)],
                  ["Monthly savings", formatUsd(result.monthlySavings)],
                  ["Break-even month", breakEvenText(result)],
                ].map(([label, value]) => (
                  <div key={label} className="p-4 rounded-2xl min-w-0" style={pageCard}>
                    <dt style={{ color: "var(--brand-muted)", fontSize: "0.88rem" }}>{label}</dt>
                    <dd className="font-display mt-2" style={{ color: "var(--brand-gold-lt)", fontSize: "1.65rem", overflowWrap: "anywhere" }}>{value}</dd>
                  </div>
                ))}
              </dl>
              {result.monthlySavings < 0 && (
                <p className="mt-4" style={pageBody}>
                  Negative monthly savings mean the custom app's monthly maintenance and hosting cost{" "}
                  {formatUsd(Math.abs(result.monthlySavings))} more per month than the app subscriptions.
                </p>
              )}
              <p className="mt-4" style={pageBody}>{breakEvenExplanation(result, input.horizon)}</p>
              <p className="mt-3" style={pageBody}>
                Over {input.horizon} months: {formatUsd(result.totals.apps)} for Shopify app subscriptions and{" "}
                {formatUsd(result.totals.custom)} for the custom app.{" "}
                {result.totals.difference > 0
                  ? "The custom app costs an estimated " + formatUsd(result.totals.difference) + " less."
                  : result.totals.difference < 0
                    ? "The app subscriptions cost an estimated " + formatUsd(-result.totals.difference) + " less."
                    : "Both options cost the same."}
              </p>
            </>
          )}
        </div>

        {result && (
          <>
            <h3 className="font-display mt-10" style={{ fontSize: "1.4rem" }}>Cumulative cost comparison</h3>
            <CostChart result={result} />
            <div
              className="mt-5 max-h-[28rem] overflow-auto rounded-xl"
              style={{ border: "1px solid rgba(243,243,245,0.2)" }}
              tabIndex={0}
              role="region"
              aria-label="Cumulative cost table, scrollable"
            >
              <table className="w-full text-sm text-right" style={{ minWidth: "560px", borderCollapse: "collapse" }}>
                <caption className="text-left p-3" style={{ color: "var(--brand-muted)" }}>
                  Cumulative costs in USD by month. Positive differences mean the custom app costs less.
                </caption>
                <thead style={{ position: "sticky", top: 0, background: "#0b0a1f", color: "#f3f3f5" }}>
                  <tr>
                    <th scope="col" className="p-3 text-left">Month</th>
                    <th scope="col" className="p-3">Shopify app subscriptions</th>
                    <th scope="col" className="p-3">Custom app</th>
                    <th scope="col" className="p-3">Difference (apps − custom)</th>
                  </tr>
                </thead>
                <tbody style={{ color: "var(--brand-muted)" }}>
                  {result.cumulative.map((r) => (
                    <tr key={r.month} style={{ borderTop: "1px solid rgba(243,243,245,0.1)" }}>
                      <th scope="row" className="p-3 text-left" style={{ fontWeight: 500 }}>{r.month}</th>
                      <td className="p-3">{formatUsd(r.apps)}</td>
                      <td className="p-3">{formatUsd(r.custom)}</td>
                      <td className="p-3">{formatUsd(r.difference)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      <section aria-labelledby="calc-assumptions-title" className="mt-12">
        <h2 id="calc-assumptions-title" className="font-display" style={pageH2}>Assumptions used in this calculation</h2>
        <ul className="mt-4 list-disc pl-6 space-y-2" style={pageBody}>
          {CALCULATOR_ASSUMPTIONS.map((a) => <li key={a}>{a}</li>)}
        </ul>
        <p className="mt-5" style={pageBody}><strong style={{ color: "var(--brand-offwhite)" }}>Estimate only.</strong> {CALCULATOR_DISCLAIMER}</p>
      </section>

      <CopySections sections={CALCULATOR_GUIDE} />
      <FinalCallCta heading="Discuss your app costs on a free call" />
    </PublicPageShell>
  );
}
