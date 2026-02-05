import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ChannelBadgeProps {
  channel?: string;
}

const channelStyles: Record<string, string> = {
  prod: "bg-green-100 text-green-800 hover:bg-green-100",
  staging: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
  dev: "bg-purple-100 text-purple-800 hover:bg-purple-100",
};

const channelLabels: Record<string, string> = {
  prod: "正式版",
  staging: "測試版",
  dev: "開發版",
};

export function ChannelBadge({ channel }: ChannelBadgeProps) {
  const ch = channel?.toLowerCase() || "prod";
  const label = channelLabels[ch] || ch;
  return (
    <Badge variant="secondary" className={cn(channelStyles[ch])}>
      {label}
    </Badge>
  );
}
