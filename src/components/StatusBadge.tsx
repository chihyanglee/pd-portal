import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CompatibilityStatus } from "@/lib/types";

interface StatusBadgeProps {
  status: CompatibilityStatus;
}

const statusStyles: Record<CompatibilityStatus, string> = {
  compatible: "bg-green-500 hover:bg-green-500 text-white",
  incompatible: "bg-red-500 hover:bg-red-500 text-white",
  unverified: "bg-gray-500 hover:bg-gray-500 text-white",
};

const statusLabels: Record<CompatibilityStatus, string> = {
  compatible: "相容",
  incompatible: "不相容",
  unverified: "未驗證",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge className={cn(statusStyles[status])}>{statusLabels[status]}</Badge>
  );
}
