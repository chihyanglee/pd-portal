import { Badge } from "@/components/ui/badge";

interface PlatformBadgeProps {
  platform: string;
}

const platformLabels: Record<string, string> = {
  web: "Web",
  desktop: "Desktop",
  ios: "iOS",
  android: "Android",
  "ios/android": "iOS/Android",
};

export function PlatformBadge({ platform }: PlatformBadgeProps) {
  const label = platformLabels[platform.toLowerCase()] || platform;
  return <Badge variant="outline">{label}</Badge>;
}
