import { SYSTEM_STATUS_META, type SystemStatus } from "@/lib/site-config";

interface StatusBadgeProps {
  status: SystemStatus;
  tone?: "light" | "dark";
  showDot?: boolean;
}

export function StatusBadge({
  status,
  tone = "light",
  showDot = true,
}: StatusBadgeProps) {
  const meta = SYSTEM_STATUS_META[status];
  const colorClass = tone === "dark" ? meta.lightBadgeClass : meta.badgeClass;
  const dotColor =
    status === "implemented"
      ? "bg-[#FF8A00]"
      : status === "in_development"
      ? tone === "dark"
        ? "bg-[#E2E8F0]"
        : "bg-[#9A4E00]"
      : tone === "dark"
      ? "bg-[#64748B]"
      : "bg-[#475569]";

  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase whitespace-nowrap ${colorClass}`}
    >
      {showDot && (
        <span
          className={`h-1.5 w-1.5 rounded-full shrink-0 ${dotColor}`}
          aria-hidden="true"
        />
      )}
      {meta.label}
    </span>
  );
}
