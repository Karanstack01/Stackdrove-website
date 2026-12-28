import { SYSTEM_STATUS_META, type SystemStatus } from "@/lib/site-config";

interface StatusBadgeProps {
  status: SystemStatus;
  tone?: "light" | "dark";
  showDot?: boolean;
}

export function StatusBadge({
  status,
  showDot = true,
}: StatusBadgeProps) {
  const meta = SYSTEM_STATUS_META[status];
  const colorClass =
    status === "implemented"
      ? "border-[#1D1D1F]/30 bg-[#EBEBEF] text-[#1D1D1F] dark:border-[#FFFFFF]/40 dark:bg-[#1D1D1F]/45 dark:text-[#E5E5EA]"
      : status === "in_development"
      ? "border-[#1D1D1F]/35 bg-white text-[#1D1D1F] dark:border-[#FFFFFF]/50 dark:bg-[#1D1D1F] dark:text-[#F5F5F7]"
      : "border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] text-[var(--sd-muted)]";

  const dotColor =
    status === "implemented"
      ? "bg-[#1D1D1F] dark:bg-[#FFFFFF]"
      : status === "in_development"
      ? "bg-[#FFFFFF] sd-pulse"
      : "bg-[var(--sd-muted)]";

  return (
    <span
      aria-label={`${meta.label}: ${meta.description}`}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${colorClass}`}
    >
      {showDot && (
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
          aria-hidden="true"
        />
      )}
      {meta.label}
    </span>
  );
}
