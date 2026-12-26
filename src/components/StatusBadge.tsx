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
      ? "border-[#263F35]/30 bg-[#E9F0E9] text-[#263F35] dark:border-[#C9EF36]/40 dark:bg-[#263F35]/45 dark:text-[#D7F562]"
      : status === "in_development"
      ? "border-[#263F35]/35 bg-white text-[#242B27] dark:border-[#C9EF36]/50 dark:bg-[#242B27] dark:text-[#F5F4EC]"
      : "border-[var(--sd-border-strong)] bg-[var(--sd-surface-inset)] text-[var(--sd-muted)]";

  const dotColor =
    status === "implemented"
      ? "bg-[#263F35] dark:bg-[#C9EF36]"
      : status === "in_development"
      ? "bg-[#C9EF36] sd-pulse"
      : "bg-[var(--sd-muted)]";

  return (
    <span
      aria-label={`${meta.label}: ${meta.description}`}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${colorClass}`}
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
