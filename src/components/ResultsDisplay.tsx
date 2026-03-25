"use client";

import { useState } from "react";
import { ScanResult, RelatedCompetency } from "@/lib/types";
import { XQButton } from "@/design-system/components/Button";
import { XQBadge } from "@/design-system/components/Badge";
import { findCompetency } from "@/lib/competencies-data";
import ChevronIcon from "@/components/ChevronIcon";

interface Props {
  result: ScanResult;
  onStartOver: () => void;
}

function normalizeRelated(
  item: RelatedCompetency | string
): RelatedCompetency {
  if (typeof item === "string") return { name: item };
  return item;
}

export default function ResultsDisplay({ result, onStartOver }: Props) {
  const [selectedCompetency, setSelectedCompetency] =
    useState<RelatedCompetency | null>(null);
  const [openInsight, setOpenInsight] = useState<number | null>(0);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [evidenceTab, setEvidenceTab] = useState<"standards" | "units">("standards");

  const lookup = findCompetency;

  return (
    <div className="space-y-12">
      {/* ── Hero: Top Competency ── */}
      <section className="xq-bg-primary-inverse xq-rounded-card p-8 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="xq-overline-12 xq-text-brand">Top Competency</span>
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

        <h2 className="xq-display-80 xq-text-brand mt-3 leading-none">
          {result.top_competency}
        </h2>

        <p className="xq-body-16 xq-text-secondary-inverse mt-5 leading-relaxed max-w-2xl">
          {result.rationale}
        </p>

        {/* Definition & Component Skills accordion */}
        {(result.competency_definition || (result.component_skills && result.component_skills.length > 0)) && (
          <div className="mt-8 pt-6 border-t border-white/10">
            <button
              type="button"
              onClick={() => setSkillsOpen(!skillsOpen)}
              className="w-full flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <span className="xq-overline-12 xq-text-brand">
                  What Is {result.top_competency}?
                </span>
                {result.component_skills && result.component_skills.length > 0 && (
                  <span className="xq-body-12 xq-text-secondary-inverse opacity-50">
                    {result.component_skills.length} component skills
                  </span>
                )}
              </div>
              <span className="xq-text-brand">
                <ChevronIcon open={skillsOpen} />
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                skillsOpen ? "max-h-[1500px] opacity-100 mt-4" : "max-h-0 opacity-0"
              }`}
            >
              {result.competency_definition && (
                <p className="xq-body-16 xq-text-primary-inverse leading-relaxed max-w-2xl mb-5">
                  {result.competency_definition}
                </p>
              )}
              {result.component_skills && result.component_skills.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.component_skills.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-4 rounded-lg bg-white/5 border border-white/10"
                    >
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="xq-body-14-bold xq-text-brand">
                          {skill.name}
                        </span>
                        <span className="xq-body-10 xq-text-secondary-inverse opacity-40">
                          {skill.id}
                        </span>
                      </div>
                      <p className="xq-body-14 xq-text-secondary-inverse opacity-70 leading-snug">
                        {skill.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* ── Insights Accordion ── */}
      {(result.why_it_matters || result.how_it_deepens || result.what_it_looks_like) && (() => {
        const insights = [
          { label: "Why This Matters Across Your Units", content: result.why_it_matters, num: "01" },
          { label: "How It Deepens the Content", content: result.how_it_deepens, num: "02" },
          { label: "What It Looks Like in Practice", content: result.what_it_looks_like, num: "03" },
        ].filter((i) => i.content);

        return (
          <section>
            <span className="xq-overline-12 xq-text-tertiary mb-4 block">
              Competency Insights
            </span>
            <div className="xq-rounded-card overflow-hidden border xq-border-primary divide-y divide-[var(--xq-line-alpha)]">
              {insights.map((insight, i) => (
                <div key={i} className="xq-bg-primary">
                  <button
                    type="button"
                    onClick={() => setOpenInsight(openInsight === i ? null : i)}
                    className="w-full flex items-center gap-4 px-6 py-5 hover:bg-[var(--xq-state-hover)] xq-transition-fast transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full xq-bg-brand xq-body-14-bold text-[var(--xq-content-fixed-primary)] shrink-0">
                      {insight.num}
                    </span>
                    <span className="xq-body-18-bold xq-text-primary flex-1 text-left">
                      {insight.label}
                    </span>
                    <span className="xq-text-tertiary">
                      <ChevronIcon open={openInsight === i} />
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openInsight === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="px-6 pb-6 pl-[4.5rem] xq-body-16 xq-text-secondary leading-relaxed">
                      {insight.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })()}

      {/* ── Supporting Evidence ── */}
      {(() => {
        // Split evidence into standards vs units
        const standardsEvidence: typeof result.supporting_evidence = [];
        const unitsEvidence: typeof result.supporting_evidence = [];
        const stringEvidence: string[] = [];

        result.supporting_evidence.forEach((item) => {
          if (typeof item === "string") {
            stringEvidence.push(item);
          } else {
            // Heuristic: standard codes have dots/dashes and are short (e.g. "RL.9-10.1", "HS-LS1-1")
            const ref = item.reference || "";
            const looksLikeStandard = /^[A-Z0-9]/.test(ref) && (ref.includes(".") || ref.includes("-")) && ref.length < 25;
            if (looksLikeStandard) {
              standardsEvidence.push(item);
            } else {
              unitsEvidence.push(item);
            }
          }
        });

        const activeItems = evidenceTab === "standards" ? standardsEvidence : unitsEvidence;
        const standardsCount = standardsEvidence.length;
        const unitsCount = unitsEvidence.length;

        return (
          <section>
            <span className="xq-overline-12 xq-text-tertiary mb-1 block">
              Supporting Evidence
            </span>
            <p className="xq-body-14 xq-text-tertiary mb-5">
              Standards and units where this competency is most critical.
            </p>

            {/* Tabs */}
            {(standardsCount > 0 && unitsCount > 0) && (
              <div className="flex gap-1 mb-5 p-1 xq-bg-secondary xq-rounded-card inline-flex">
                <button
                  type="button"
                  onClick={() => setEvidenceTab("standards")}
                  className={`px-4 py-2 xq-body-14-bold xq-rounded-card xq-transition-fast transition-all ${
                    evidenceTab === "standards"
                      ? "xq-bg-primary xq-text-primary xq-shadow-light"
                      : "xq-text-tertiary hover:xq-text-secondary"
                  }`}
                >
                  Standards ({standardsCount})
                </button>
                <button
                  type="button"
                  onClick={() => setEvidenceTab("units")}
                  className={`px-4 py-2 xq-body-14-bold xq-rounded-card xq-transition-fast transition-all ${
                    evidenceTab === "units"
                      ? "xq-bg-primary xq-text-primary xq-shadow-light"
                      : "xq-text-tertiary hover:xq-text-secondary"
                  }`}
                >
                  Units ({unitsCount})
                </button>
              </div>
            )}

            {/* Evidence cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeItems.map((item, i) => {
                if (typeof item === "string") return null;
                return (
                  <div
                    key={i}
                    className="p-5 xq-rounded-card border xq-border-primary xq-bg-primary"
                  >
                    <span className="xq-body-14-bold xq-text-brand">
                      {item.reference}
                    </span>
                    <p className="xq-body-14 xq-text-tertiary mt-1 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                    <p className="xq-body-14 xq-text-secondary mt-2 leading-relaxed">
                      {item.connection}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Fallback for plain string evidence */}
            {stringEvidence.length > 0 && activeItems.length === 0 && (
              <div className="space-y-3">
                {stringEvidence.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 xq-body-16 xq-text-secondary"
                  >
                    <span className="xq-text-brand mt-0.5 shrink-0 xq-body-16-bold">—</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })()}

      {/* ── Performance Levels ── */}
      {result.performance_levels && result.performance_levels.length > 0 && (
        <section>
          <span className="xq-overline-12 xq-text-tertiary mb-4 block">
            Performance Levels
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {result.performance_levels.map((pl) => (
              <div
                key={pl.level}
                className="p-4 xq-rounded-card border xq-border-primary xq-bg-primary"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full xq-bg-brand xq-body-12-bold text-[var(--xq-content-fixed-primary)]">
                    {pl.level}
                  </span>
                  <span className="xq-body-14-bold xq-text-primary">
                    {pl.levelName}
                  </span>
                </div>
                <p className="xq-body-14 xq-text-secondary leading-snug">
                  {pl.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Other Competencies ── */}
      <section>
        <span className="xq-overline-12 xq-text-tertiary mb-1 block">
          Other Competencies Worth Exploring
        </span>
        <p className="xq-body-14 xq-text-tertiary mb-5">
          Click to learn more about each competency.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {result.related_competencies.map((item, i) => {
            const comp = normalizeRelated(item);
            const match = lookup(comp.name);
            return (
              <button
                key={i}
                type="button"
                onClick={() => setSelectedCompetency(comp)}
                className="text-left p-5 xq-rounded-card border xq-border-primary xq-bg-primary hover:border-[var(--xq-color-brand)] hover:xq-shadow-light xq-transition-fast transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="xq-body-16-bold xq-text-primary group-hover:xq-text-brand xq-transition-fast transition-colors">
                    {comp.name}
                  </span>
                  {comp.competency_id && (
                    <XQBadge size="sm">{comp.competency_id}</XQBadge>
                  )}
                </div>
                {match?.shortDescription && (
                  <p className="xq-body-14 xq-text-tertiary">{match.shortDescription}</p>
                )}
                {comp.reason && (
                  <p className="xq-body-14 xq-text-secondary mt-2 leading-snug">
                    {comp.reason}
                  </p>
                )}
                {match?.domain && (
                  <span className="xq-overline-12 xq-text-tertiary mt-3 inline-block">
                    {match.domain}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── Competency Detail Modal ── */}
      {selectedCompetency && (() => {
        const match = lookup(selectedCompetency.name);
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCompetency(null)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <div
              className="relative xq-bg-primary xq-rounded-overlay xq-shadow-heavy max-w-lg w-full p-8 sm:p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedCompetency(null)}
                className="absolute top-4 right-4 xq-text-tertiary hover:xq-text-primary xq-transition-fast transition-colors"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {selectedCompetency.competency_id && (
                  <XQBadge size="sm">{selectedCompetency.competency_id}</XQBadge>
                )}
                {match?.domain && (
                  <span className="xq-overline-12 xq-text-tertiary">
                    {match.domain}
                  </span>
                )}
              </div>

              <h3 className="xq-headline-32 xq-text-primary mt-3">
                {selectedCompetency.name}
              </h3>

              {match?.shortDescription && (
                <p className="xq-body-18 xq-text-brand mt-2">
                  {match.shortDescription}
                </p>
              )}

              {match?.definition && (
                <p className="xq-body-16 xq-text-secondary mt-4 leading-relaxed">
                  {match.definition}
                </p>
              )}

              {selectedCompetency.reason && (
                <div className="mt-6 p-4 xq-rounded-card xq-bg-secondary">
                  <span className="xq-overline-12 xq-text-brand">
                    Why It Matters for This Course
                  </span>
                  <p className="xq-body-14 xq-text-secondary mt-2 leading-relaxed">
                    {selectedCompetency.reason}
                  </p>
                </div>
              )}

              <div className="mt-8 flex justify-end">
                <XQButton
                  variant="secondary"
                  size="sm"
                  onClick={() => setSelectedCompetency(null)}
                >
                  Close
                </XQButton>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── Actions ── */}
      <div className="flex justify-center pt-2 pb-4">
        <XQButton variant="secondary" size="md" onClick={onStartOver}>
          Start Over
        </XQButton>
      </div>
    </div>
  );
}
