import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChannelBadge } from "./ChannelBadge";
import { Release, App } from "@/lib/types";

interface ReleaseCardProps {
  release: Release;
  app?: App;
  showAppName?: boolean;
}

export function ReleaseCard({ release, app, showAppName = true }: ReleaseCardProps) {
  const formattedDate = new Date(release.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            <Link
              href={`/releases/${release.appId}/${release.version}`}
              className="hover:underline"
            >
              {showAppName && app ? `${app.name} ` : ""}v{release.version}
            </Link>
          </CardTitle>
          <div className="flex gap-2">
            <ChannelBadge channel={release.channel} />
            {release.breaking.length > 0 && (
              <Badge variant="destructive">Breaking</Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-2">{formattedDate}</p>
        {release.highlights.length > 0 && (
          <ul className="text-sm space-y-1">
            {release.highlights.slice(0, 3).map((highlight, i) => (
              <li key={i} className="text-muted-foreground">
                • {highlight}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
