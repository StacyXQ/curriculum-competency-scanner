"use client";

import { ScanResult } from "@/lib/types";
import { XQButton } from "@/design-system/components/Button";
import { XQBadge } from "@/design-system/components/Badge";
import { XQChip } from "@/design-system/components/Chip";

interface Props {
  result: ScanResult;
  onStartOver: () => void;
}

export default function ResultsDisplay({ result, onStartOver }: Props) {
  return (
    <div className="space-y-10">
      <div>
        <span className="xq-overline-12 xq-text-tertiary">
          Analysis Complete
        </span>
        <h2 className="xq-headline-32 xq-text-primary mt-1">
          Your Top-Priority Competency
        </h2>
        <p className="xq-body-16 xq-text-secondary mt-2">
          Based on your standards and units, here is the highest-leverage
          competency to focus on this year.
        </p>
      </div>

      <div className="xq-bg-primary-inverse xq-rounded-card p-8">
        <div className="flex items-center gap-3">
          <span className="xq-overline-12 xq-text-brand">
            Top Competency
          </span>
          {result.competency_id && (
            <XQBadge size="sm" variant="outline" inverse>
              {result.competency_id}
            </XQBadge>
          )}
          {result.domain && (
            <XQBadge size="sm" variant="outline" inverse>
              {result.domain}
            </XQBadge>
          )}
        </div>
        <h3 className="xq-display-56 xq-text-brand mt-2">
          {result.top_competency}
        </h3>
        <p className="xq-body-18 xq-text-secondary-inverse mt-4 leading-relaxed">
          {result.rationale}
        </p>
      </div>

      <div>
        <h4 className="xq-headline-28 xq-text-primary mb-4">
          Supporting Evidence
        </h4>
        <ul className="space-y-3">
          {result.supporting_evidence.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 xq-body-16 xq-text-secondary"
            >
              <span className="xq-text-brand mt-0.5 flex-shrink-0 xq-body-16-bold">
                —
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="xq-headline-28 xq-text-primary mb-4">
          Related Competencies
        </h4>
        <div className="flex flex-wrap gap-2">
          {result.related_competencies.map((comp, i) => (
            <XQChip key={i} size="sm">
              {comp}
            </XQChip>
          ))}
        </div>
      </div>

      <div className="flex justify-center pt-4">
        <XQButton variant="secondary" size="md" onClick={onStartOver}>
          Start Over
        </XQButton>
      </div>
    </div>
  );
}
