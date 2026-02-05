import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Severity = "critical" | "high" | "medium" | "low";

interface SeverityBadgeProps {
  severity: Severity;
  count?: number;
}

const severityStyles: Record<Severity, string> = {
  critical: "bg-red-500 hover:bg-red-500 text-white",
  high: "bg-orange-500 hover:bg-orange-500 text-white",
  medium: "bg-yellow-500 hover:bg-yellow-500 text-black",
  low: "bg-blue-500 hover:bg-blue-500 text-white",
};

const severityLabels: Record<Severity, string> = {
  critical: "嚴重",
  high: "高",
  medium: "中",
  low: "低",
};

export function SeverityBadge({ severity, count }: SeverityBadgeProps) {
  const label = count !== undefined ? `${count} ${severityLabels[severity]}` : severityLabels[severity];
  return (
    <Badge className={cn(severityStyles[severity])}>
      {label}
    </Badge>
  );
}
