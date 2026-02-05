import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/PageHeader";
import { SeverityBadge } from "@/components/SeverityBadge";
import { getSecuritySummaries, getApps } from "@/lib/content";
import { ExternalLink } from "lucide-react";

export default function SecurityPage() {
  const summaries = getSecuritySummaries();
  const apps = getApps();

  return (
    <div>
      <PageHeader
        title="安全性"
        description="所有應用程式的安全掃描摘要"
      />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>應用程式</TableHead>
            <TableHead>上次掃描</TableHead>
            <TableHead>工具</TableHead>
            <TableHead>嚴重</TableHead>
            <TableHead>高</TableHead>
            <TableHead>中</TableHead>
            <TableHead>低</TableHead>
            <TableHead>報告</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {summaries.map((summary) => {
            const app = apps.find((a) => a.appId === summary.appId);
            return (
              <TableRow key={summary.appId}>
                <TableCell className="font-medium">
                  <Link
                    href={`/apps/${summary.appId}`}
                    className="hover:underline"
                  >
                    {app?.name || summary.appId}
                  </Link>
                </TableCell>
                <TableCell>
                  {new Date(summary.lastScanDate).toLocaleDateString("zh-TW", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </TableCell>
                <TableCell>{summary.tool}</TableCell>
                <TableCell>
                  {summary.counts.critical > 0 ? (
                    <SeverityBadge severity="critical" count={summary.counts.critical} />
                  ) : (
                    <span className="text-muted-foreground">0</span>
                  )}
                </TableCell>
                <TableCell>
                  {summary.counts.high > 0 ? (
                    <SeverityBadge severity="high" count={summary.counts.high} />
                  ) : (
                    <span className="text-muted-foreground">0</span>
                  )}
                </TableCell>
                <TableCell>
                  {summary.counts.medium > 0 ? (
                    <SeverityBadge severity="medium" count={summary.counts.medium} />
                  ) : (
                    <span className="text-muted-foreground">0</span>
                  )}
                </TableCell>
                <TableCell>
                  {summary.counts.low > 0 ? (
                    <SeverityBadge severity="low" count={summary.counts.low} />
                  ) : (
                    <span className="text-muted-foreground">0</span>
                  )}
                </TableCell>
                <TableCell>
                  <a
                    href={summary.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
