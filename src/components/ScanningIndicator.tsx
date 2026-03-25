"use client";

export default function ScanningIndicator() {
  return (
    <div className="flex flex-col items-center justify-center py-24 space-y-8">
      <div className="w-14 h-14 border-4 border-[var(--xq-color-brand-20)] border-t-[var(--xq-color-brand)] rounded-full animate-spin" />
      <div className="text-center space-y-2">
        <h2 className="xq-headline-32 xq-text-primary">
          Scanning
        </h2>
        <p className="xq-body-16 xq-text-secondary">
          Analyzing your standards and units using XQ Reframe...
        </p>
      </div>
    </div>
  );
}
