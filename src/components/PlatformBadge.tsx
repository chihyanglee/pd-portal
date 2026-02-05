import { Badge } from "@/components/ui/badge";

interface PlatformBadgeProps {
  platform: string;
}

const platformLabels: Record<string, string> = {
  web: "網頁版",
  desktop: "桌面版",
  ios: "iOS",
  android: "Android",
  "ios/android": "iOS/Android",
};

export function PlatformBadge({ platform }: PlatformBadgeProps) {
  const label = platformLabels[platform.toLowerCase()] || platform;
  return <Badge variant="outline">{label}</Badge>;
}
