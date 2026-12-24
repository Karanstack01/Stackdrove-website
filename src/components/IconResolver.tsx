import {
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckSquare,
  Cpu,
  Database,
  FileText,
  GitMerge,
  GraduationCap,
  HeartPulse,
  Layers,
  LifeBuoy,
  MessageSquare,
  Package,
  Receipt,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

const ICONS = {
  users: Users,
  briefcase: Briefcase,
  "check-square": CheckSquare,
  "life-buoy": LifeBuoy,
  package: Package,
  "file-text": FileText,
  receipt: Receipt,
  calendar: Calendar,
  "bar-chart": BarChart3,
  "bar-chart-3": BarChart3,
  workflow: Workflow,
  "message-square": MessageSquare,
  database: Database,
  "git-merge": GitMerge,
  zap: Zap,
  layers: Layers,
  cpu: Cpu,
  "book-open": BookOpen,
  "trending-up": TrendingUp,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  "building-2": Building2,
} as const;

export type IconKey = keyof typeof ICONS;

export function IconResolver({
  name,
  className = "h-5 w-5",
}: {
  name: IconKey;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Layers;
  return <Icon className={className} aria-hidden="true" />;
}
