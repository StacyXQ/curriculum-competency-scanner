"use client";

import { useState, useRef, useEffect } from "react";
import { Standard } from "@/lib/types";
import {
  FRAMEWORKS,
  FRAMEWORK_NAMES,
  COURSE_PRESETS,
  resolvePreset,
} from "@/lib/standards-data";
import { XQButton } from "@/design-system/components/Button";
import { XQBadge } from "@/design-system/components/Badge";

interface Props {
  standards: Standard[];
  onStandardsChange: (standards: Standard[]) => void;
  onNext: () => void;
}

export default function StandardsSelector({
  standards,
  onStandardsChange,
  onNext,
}: Props) {
  const [selectedFramework, setSelectedFramework] = useState("");
  const [selectedCode, setSelectedCode] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const groups = selectedFramework ? FRAMEWORKS[selectedFramework] : [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
        setSearch("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (dropdownOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [dropdownOpen]);

  const filteredGroups = groups
    .map((group) => ({
      ...group,
      standards: group.standards.filter((s) => {
        const q = search.toLowerCase();
        return (
          s.code.toLowerCase().includes(q) ||
          s.statement.toLowerCase().includes(q) ||
          group.label.toLowerCase().includes(q)
        );
      }),
    }))
    .filter((group) => group.standards.length > 0);

  function handleSelect(code: string) {
    setSelectedCode(code);
    setDropdownOpen(false);
    setSearch("");
    setError(null);
  }

  function handleAdd() {
    if (!selectedCode) return;
    setError(null);

    const match = groups
      .flatMap((g) => g.standards)
      .find((s) => s.code === selectedCode);

    if (!match) {
      setError("Standard not found");
      return;
    }

    if (standards.some((s) => s.code === match.code)) {
      setError("Standard already added");
      return;
    }

    const standard: Standard = {
      code: match.code,
      statement: match.statement,
      framework: selectedFramework,
    };

    onStandardsChange([...standards, standard]);
    setSelectedCode("");
  }

  function handleRemove(index: number) {
    onStandardsChange(standards.filter((_, i) => i !== index));
  }

  const selectedStandard = selectedCode
    ? groups.flatMap((g) => g.standards).find((s) => s.code === selectedCode)
    : null;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="xq-headline-32 xq-text-primary">
          Select Your Standards
        </h2>
        <p className="xq-body-16 xq-text-secondary mt-2">
          Quick-add a full course, or pick individual standards below.
        </p>
      </div>

      {/* Quick Add by Course */}
      <div>
        <span className="xq-overline-12 xq-text-tertiary">
          Quick Add by Course
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-3">
          {COURSE_PRESETS.map((preset) => {
            const resolved = resolvePreset(preset);
            const newCount = resolved.filter(
              (s) => !standards.some((added) => added.code === s.code)
            ).length;
            const allAdded = newCount === 0;

            return (
              <button
                key={preset.name}
                type="button"
                disabled={allAdded}
                onClick={() => {
                  const newStandards = resolved
                    .filter(
                      (s) => !standards.some((added) => added.code === s.code)
                    )
                    .map((s) => ({
                      code: s.code,
                      statement: s.statement,
                      framework: preset.framework,
                    }));
                  onStandardsChange([...standards, ...newStandards]);
                }}
                className={`text-left p-4 xq-rounded-card border xq-transition-fast transition-all ${
                  allAdded
                    ? "xq-border-primary opacity-40 cursor-not-allowed xq-bg-tertiary"
                    : "xq-border-primary xq-bg-primary hover:border-[var(--xq-color-brand)] hover:xq-shadow-light cursor-pointer"
                }`}
                title={preset.description}
              >
                <div className="xq-body-16-bold xq-text-primary">
                  {preset.name}
                </div>
                <div className="xq-body-12 xq-text-tertiary mt-1">
                  {allAdded
                    ? `${resolved.length} standards added`
                    : `${newCount} standard${newCount === 1 ? "" : "s"}`}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t xq-border-primary" />
        </div>
        <div className="relative flex justify-center">
          <span className="xq-overline-12 xq-text-tertiary xq-bg-secondary px-3">
            or add individually
          </span>
        </div>
      </div>

      <div className="flex gap-3 items-end">
        <div className="w-56 shrink-0">
          <label className="block xq-annotation-12 xq-text-secondary mb-2">
            Framework
          </label>
          <select
            value={selectedFramework}
            onChange={(e) => {
              setSelectedFramework(e.target.value);
              setSelectedCode("");
              setDropdownOpen(false);
              setSearch("");
              setError(null);
            }}
            className="w-full xq-h-input-md xq-rounded-input border xq-stroke-base xq-border-input xq-body-14 xq-text-primary xq-bg-primary px-3 focus:outline-none focus:border-[var(--xq-color-brand)]"
          >
            <option value="">Select a framework...</option>
            {FRAMEWORK_NAMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 relative" ref={dropdownRef}>
          <label className="block xq-annotation-12 xq-text-secondary mb-2">
            Standard
          </label>
          <button
            type="button"
            onClick={() => {
              if (selectedFramework) setDropdownOpen((o) => !o);
            }}
            disabled={!selectedFramework}
            className="w-full xq-h-input-md xq-rounded-input border xq-stroke-base xq-border-input xq-body-14 text-left xq-bg-primary px-3 focus:outline-none focus:border-[var(--xq-color-brand)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-between gap-2"
          >
            <span
              className={
                selectedCode ? "xq-text-primary" : "xq-text-tertiary"
              }
            >
              {selectedCode
                ? `${selectedCode} — ${selectedStandard?.statement?.slice(0, 60)}...`
                : selectedFramework
                  ? "Select a standard..."
                  : "Choose a framework first"}
            </span>
            <svg
              className={`w-4 h-4 xq-text-tertiary shrink-0 xq-transition-fast transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {dropdownOpen && (
            <div className="absolute z-50 mt-1 w-full xq-bg-primary border xq-border-primary xq-rounded-overlay xq-shadow-heavy">
              <div className="p-2 border-b xq-border-primary">
                <input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by code or keyword..."
                  className="w-full px-3 py-2 border xq-border-input xq-rounded-input xq-body-14 xq-text-primary focus:outline-none focus:border-[var(--xq-color-brand)]"
                />
              </div>
              <div className="max-h-72 overflow-y-auto overscroll-contain">
                {filteredGroups.length === 0 ? (
                  <div className="px-3 py-4 xq-body-14 xq-text-tertiary text-center">
                    No standards match your filter.
                  </div>
                ) : (
                  filteredGroups.map((group) => (
                    <div key={group.label}>
                      <div className="px-3 py-2 xq-overline-12 xq-text-tertiary xq-bg-secondary sticky top-0">
                        {group.label}
                      </div>
                      {group.standards.map((s) => {
                        const alreadyAdded = standards.some(
                          (added) => added.code === s.code
                        );
                        return (
                          <button
                            key={s.code}
                            type="button"
                            onClick={() =>
                              !alreadyAdded && handleSelect(s.code)
                            }
                            disabled={alreadyAdded}
                            className={`w-full text-left px-3 py-2.5 border-b border-[var(--xq-line-alpha)] last:border-b-0 xq-transition-fast transition-colors ${
                              alreadyAdded
                                ? "opacity-40 cursor-not-allowed xq-bg-tertiary"
                                : "hover:bg-[var(--xq-state-hover)] cursor-pointer"
                            } ${selectedCode === s.code ? "bg-[var(--xq-state-hover)]" : ""}`}
                          >
                            <span className="xq-body-14-bold xq-text-brand">
                              {s.code}
                            </span>
                            {alreadyAdded && (
                              <span className="xq-body-12 xq-text-tertiary ml-2">
                                (added)
                              </span>
                            )}
                            <p className="xq-body-12 xq-text-secondary mt-0.5 line-clamp-2">
                              {s.statement}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <XQButton
          variant="brand"
          size="sm"
          onClick={handleAdd}
          disabled={!selectedCode}
        >
          Add Standard
        </XQButton>
      </div>

      {selectedCode && selectedStandard && (
        <div className="p-4 bg-[var(--xq-color-brand-10)] border border-[var(--xq-color-brand)] xq-rounded-card">
          <span className="xq-body-14-bold xq-text-brand">
            {selectedCode}
          </span>
          <p className="xq-body-14 xq-text-primary mt-1">
            {selectedStandard.statement}
          </p>
        </div>
      )}

      {error && (
        <p className="xq-body-14 text-[var(--xq-color-error)]">{error}</p>
      )}

      {standards.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="xq-overline-12 xq-text-tertiary">
                Added Standards
              </span>
              <XQBadge size="sm">{standards.length}</XQBadge>
            </div>
            <button
              onClick={() => onStandardsChange([])}
              className="xq-body-12 xq-text-tertiary hover:text-[var(--xq-color-error)] xq-transition-fast transition-colors"
            >
              Clear all
            </button>
          </div>
          <ul className="space-y-2">
            {standards.map((s, i) => (
              <li
                key={i}
                className="flex items-start justify-between gap-3 p-4 xq-bg-primary xq-rounded-card border xq-border-primary"
              >
                <div className="min-w-0">
                  <span className="xq-body-14-bold xq-text-brand">
                    {s.code}
                  </span>
                  {s.framework && (
                    <span className="xq-body-12 xq-text-tertiary ml-2">
                      ({s.framework})
                    </span>
                  )}
                  <p className="xq-body-14 xq-text-secondary mt-1">
                    {s.statement}
                  </p>
                </div>
                <button
                  onClick={() => handleRemove(i)}
                  className="xq-text-tertiary hover:text-[var(--xq-color-error)] xq-transition-fast transition-colors text-lg leading-none flex-shrink-0"
                  aria-label="Remove standard"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex justify-end">
        <XQButton
          variant="primary"
          size="md"
          onClick={onNext}
          disabled={standards.length === 0}
        >
          Next: Add Units
        </XQButton>
      </div>
    </div>
  );
}
