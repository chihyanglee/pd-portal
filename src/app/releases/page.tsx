import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/PageHeader";
import { ChannelBadge } from "@/components/ChannelBadge";
import { getReleases, getApps, getProducts } from "@/lib/content";

export default async function ReleasesPage() {
  const releases = await getReleases();
  const apps = getApps();
  const products = getProducts();

  return (
    <div>
      <PageHeader
        title="版本發布"
        description="所有應用程式的版本說明"
      />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>應用程式</TableHead>
            <TableHead>版本</TableHead>
            <TableHead>日期</TableHead>
            <TableHead>頻道</TableHead>
            <TableHead>重大變更</TableHead>
            <TableHead>重點</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {releases.map((release) => {
            const app = apps.find((a) => a.appId === release.appId);
            return (
              <TableRow key={`${release.appId}-${release.version}`}>
                <TableCell className="font-medium">
                  <Link
                    href={`/apps/${release.appId}`}
                    className="hover:underline"
                  >
                    {app?.name || release.appId}
                  </Link>
                </TableCell>
                <TableCell>
                  <Link
                    href={`/releases/${release.appId}/${release.version}`}
                    className="hover:underline font-mono"
                  >
                    v{release.version}
                  </Link>
                </TableCell>
                <TableCell>
                  {new Date(release.date).toLocaleDateString("zh-TW", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </TableCell>
                <TableCell>
                  <ChannelBadge channel={release.channel} />
                </TableCell>
                <TableCell>
                  {release.breaking.length > 0 ? (
                    <Badge variant="destructive">是</Badge>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell className="max-w-md truncate">
                  {release.highlights[0] || "—"}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
