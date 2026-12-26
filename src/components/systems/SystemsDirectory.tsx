"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import { SystemFlipCard } from "@/components/systems/SystemFlipCard";
import {
  SYSTEM_CATEGORIES,
  SYSTEMS_CATALOGUE,
  type SystemCategory,
} from "@/data/systems";
import { SYSTEM_STATUS_META, type SystemStatus } from "@/lib/site-config";

const STATUS_FILTERS: ("all" | SystemStatus)[] = [
  "all",
  "implemented",
  "in_development",
  "solution_concept",
];

export function SystemsDirectory() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | SystemCategory
  >("All");
  const [selectedStatus, setSelectedStatus] = useState<"all" | SystemStatus>(
    "all"
  );

  const filteredSystems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SYSTEMS_CATALOGUE.filter((sys) => {
      const matchesCategory =
        selectedCategory === "All" || sys.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "all" || sys.status === selectedStatus;
      const matchesQuery =
        !q ||
        sys.name.toLowerCase().includes(q) ||
        sys.shortDescription.toLowerCase().includes(q) ||
        sys.businessChallenge.toLowerCase().includes(q) ||
        sys.domainTags.some((t) => t.toLowerCase().includes(q)) ||
        sys.coreModules.some((m) => m.toLowerCase().includes(q)) ||
        sys.features.some((f) => f.toLowerCase().includes(q));
      return matchesCategory && matchesStatus && matchesQuery;
    });
  }, [query, selectedCategory, selectedStatus]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("All");
    setSelectedStatus("all");
  };

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedStatus !== "all";

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="glass-light rounded-2xl p-5 sm:p-6">
        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          <div className="relative lg:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4E5A53]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search systems, modules, or problems (e.g., CRM, WhatsApp, invoices)..."
              aria-label="Search systems portfolio"
              className="w-full rounded-xl border border-[#242B27]/15 bg-[#F5F4EC] py-2.5 pl-10 pr-4 text-sm text-[#242B27] placeholder:text-[#4E5A53]/70 focus:border-[#263F35] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sd-accent)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end">
            <span className="text-xs font-semibold tracking-wider text-[#4E5A53]">
              Status:
            </span>
            {STATUS_FILTERS.map((st) => {
              const active = selectedStatus === st;
              const label =
                st === "all" ? "All Statuses" : SYSTEM_STATUS_META[st].label;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedStatus(st)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#263F35] text-white"
                      : "border border-[#242B27]/12 bg-[#F5F4EC] text-[#242B27] hover:border-[#263F35]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 overflow-x-auto border-t border-[#242B27]/10 pt-4 no-scrollbar">
          {SYSTEM_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === "All"
                ? SYSTEMS_CATALOGUE.length
                : SYSTEMS_CATALOGUE.filter((s) => s.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#242B27] text-white"
                    : "border border-[#242B27]/12 bg-white text-[#242B27] hover:bg-[#E9F0E9]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-xs ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[#E9F0E9] text-[#242B27]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#242B27]">
          Showing{" "}
          <span className="font-heading font-semibold">
            {filteredSystems.length}
          </span>{" "}
          of {SYSTEMS_CATALOGUE.length} systems ·{" "}
          <span className="text-xs text-[#4E5A53]">
            Click the <strong className="text-[#242B27]">flip icon</strong> in
            any card corner to preview its interface & modules.
          </span>
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#263F35] hover:text-[#242B27]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {filteredSystems.length === 0 ? (
        <div className="glass-light rounded-2xl border-dashed p-12 text-center">
          <p className="font-heading text-lg font-semibold text-[#242B27]">
            No matching systems found
          </p>
          <p className="mt-2 text-sm text-[#4E5A53]">
            Try broadening your search term or resetting the category and status
            filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#263F35] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1C3028]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Show All Systems</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredSystems.map((system) => (
            <SystemFlipCard
              key={system.slug}
              system={system}
              tone="light"
              showOrder
            />
          ))}
        </div>
      )}
    </div>
  );
}
