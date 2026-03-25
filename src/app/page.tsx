"use client";

import { useState } from "react";
import { Standard, ScanResult, AppStep } from "@/lib/types";
import StandardsSelector from "@/components/StandardsSelector";
import UnitsInput from "@/components/UnitsInput";
import ResultsDisplay from "@/components/ResultsDisplay";
import ScanningIndicator from "@/components/ScanningIndicator";

const STEPS: { key: AppStep; label: string }[] = [
  { key: "standards", label: "Standards" },
  { key: "units", label: "Units" },
  { key: "results", label: "Results" },
];

export default function Home() {
  const [step, setStep] = useState<AppStep>("standards");
  const [standards, setStandards] = useState<Standard[]>([]);
  const [units, setUnits] = useState("");
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleScan() {
    setStep("scanning");
    setError(null);

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ standards, units }),
      });

      const text = await res.text();

      let data: unknown;
      try {
        data = JSON.parse(text);
      } catch {
        console.error("Non-JSON response from /api/scan:", text);
        throw new Error(
          "Server returned an invalid response. Check the terminal for details."
        );
      }

      if (!res.ok) {
        throw new Error(
          (data as { error?: string }).error || `Scan failed (${res.status})`
        );
      }

      setResult(data as ScanResult);
      setStep("results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Scan failed");
      setStep("units");
    }
  }

  function handleStartOver() {
    setStandards([]);
    setUnits("");
    setResult(null);
    setError(null);
    setStep("standards");
  }

  const currentStepIndex = STEPS.findIndex(
    (s) => s.key === step || (step === "scanning" && s.key === "results")
  );

  return (
    <div className="flex flex-col flex-1 items-center">
      {/* Header */}
      <header className="w-full xq-bg-primary-inverse py-10 pb-12">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="xq-display-56 xq-text-primary-inverse">
            Competency Scanner
          </h1>
          <p className="xq-body-20 xq-text-secondary-inverse mt-3 max-w-xl">
            Identify the highest-leverage competency for your course by
            analyzing your standards and units.
          </p>

          {/* Step indicator — inside header */}
          <div className="flex items-center gap-2 mt-8">
            {STEPS.map((s, i) => (
              <div key={s.key} className="flex items-center gap-2">
                <div
                  className={`flex items-center justify-center w-7 h-7 rounded-full xq-body-12-bold xq-transition-fast transition-colors ${
                    i <= currentStepIndex
                      ? "xq-bg-brand text-[var(--xq-content-fixed-primary)]"
                      : "bg-white/10 xq-text-secondary-inverse"
                  }`}
                >
                  {i + 1}
                </div>
                <span
                  className={`xq-body-14 xq-transition-fast transition-colors ${
                    i <= currentStepIndex
                      ? "xq-text-primary-inverse"
                      : "xq-text-secondary-inverse opacity-50"
                  }`}
                >
                  {s.label}
                </span>
                {i < STEPS.length - 1 && (
                  <div
                    className={`w-8 h-px xq-transition-fast transition-colors ${
                      i < currentStepIndex
                        ? "bg-[var(--xq-color-brand)]"
                        : "bg-white/15"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="w-full max-w-4xl mx-auto px-6 py-10 -mt-4">
        {error && (
          <div className="mb-8 p-4 border border-[var(--xq-color-error)] xq-rounded-card bg-[var(--xq-color-error-10)]">
            <p className="xq-body-14 text-[var(--xq-color-error)]">
              {error}
            </p>
          </div>
        )}

        {step === "standards" && (
          <StandardsSelector
            standards={standards}
            onStandardsChange={setStandards}
            onNext={() => setStep("units")}
          />
        )}

        {step === "units" && (
          <UnitsInput
            units={units}
            onUnitsChange={setUnits}
            onNext={handleScan}
            onBack={() => setStep("standards")}
          />
        )}

        {step === "scanning" && <ScanningIndicator />}

        {step === "results" && result && (
          <ResultsDisplay result={result} onStartOver={handleStartOver} />
        )}
      </main>

      {/* Footer */}
      <footer className="w-full mt-auto py-6 border-t xq-border-primary">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between">
          <span className="xq-body-12 xq-text-tertiary">
            Powered by XQ Reframe
          </span>
          <span className="xq-body-12 xq-text-tertiary">
            XQ Institute
          </span>
        </div>
      </footer>
    </div>
  );
}
