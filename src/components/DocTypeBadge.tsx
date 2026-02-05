import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { DocType } from "@/lib/types";

interface DocTypeBadgeProps {
  type: DocType;
}

const typeStyles: Record<DocType, string> = {
  Guide: "bg-blue-100 text-blue-800 hover:bg-blue-100",
  API: "bg-purple-100 text-purple-800 hover:bg-purple-100",
  Runbook: "bg-orange-100 text-orange-800 hover:bg-orange-100",
  ADR: "bg-green-100 text-green-800 hover:bg-green-100",
};

const typeLabels: Record<DocType, string> = {
  Guide: "指南",
  API: "API",
  Runbook: "操作手冊",
  ADR: "架構決策",
};

export function DocTypeBadge({ type }: DocTypeBadgeProps) {
  return (
    <Badge variant="secondary" className={cn(typeStyles[type])}>
      {typeLabels[type]}
    </Badge>
  );
}
