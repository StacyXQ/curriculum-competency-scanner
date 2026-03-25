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
      <header className="w-full xq-bg-primary-inverse py-8">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="xq-headline-40 xq-text-brand">
            Competency Scanner
          </h1>
          <p className="xq-body-18 xq-text-secondary-inverse mt-2">
            Identify the highest-leverage competency for your course
          </p>
        </div>
      </header>

      {/* Step indicator */}
      <div className="w-full max-w-3xl mx-auto px-6 pt-8">
        <div className="flex items-center gap-3">
          {STEPS.map((s, i) => (
            <div key={s.key} className="flex items-center gap-3">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full xq-body-14-bold transition-colors ${
                  i <= currentStepIndex
                    ? "xq-bg-brand xq-text-primary"
                    : "xq-bg-tertiary xq-text-tertiary"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`xq-body-14-bold ${
                  i <= currentStepIndex
                    ? "xq-text-primary"
                    : "xq-text-tertiary"
                }`}
              >
                {s.label}
              </span>
              {i < STEPS.length - 1 && (
                <div
                  className={`w-12 h-0.5 transition-colors ${
                    i < currentStepIndex
                      ? "bg-[var(--xq-color-brand)]"
                      : "xq-bg-tertiary"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <main className="w-full max-w-3xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-6 p-4 xq-bg-error border xq-border-error xq-rounded-card">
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
    </div>
  );
}
