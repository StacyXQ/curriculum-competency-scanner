"use client";

import { XQButton } from "@/design-system/components/Button";

interface Props {
  units: string;
  onUnitsChange: (units: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function UnitsInput({
  units,
  onUnitsChange,
  onNext,
  onBack,
}: Props) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="xq-headline-32 xq-text-primary">
          Describe Your Units
        </h2>
        <p className="xq-body-16 xq-text-secondary mt-2">
          Describe the units you plan to teach this year. Include major projects,
          assessments, and recurring tasks students will complete.
        </p>
      </div>

      <textarea
        value={units}
        onChange={(e) => onUnitsChange(e.target.value)}
        rows={14}
        placeholder={`Example:\n\nUnit 1: Foundations of Argument\n- Students read informational texts and identify claims, evidence, and reasoning\n- Socratic seminar on a current event topic\n- Assessment: Write a short argumentative paragraph with evidence\n\nUnit 2: Research & Inquiry\n- Multi-source research project on a social issue\n- Students evaluate source credibility\n- Assessment: Annotated bibliography + research summary\n\n...`}
        className="w-full px-4 py-3 border xq-stroke-base xq-border-input xq-rounded-input xq-body-16 xq-text-primary xq-bg-primary focus:outline-none focus:border-[var(--xq-color-brand)] resize-y min-h-[200px]"
      />

      <div className="flex justify-between">
        <XQButton variant="secondary" size="md" onClick={onBack}>
          Back
        </XQButton>
        <XQButton
          variant="brand"
          size="md"
          onClick={onNext}
          disabled={!units.trim()}
        >
          Scan for Competencies
        </XQButton>
      </div>
    </div>
  );
}
