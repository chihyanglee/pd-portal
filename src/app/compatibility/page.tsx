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
import { StatusBadge } from "@/components/StatusBadge";
import { getCompatibilityRules, getApps } from "@/lib/content";
import { ExternalLink } from "lucide-react";

export default function CompatibilityPage() {
  const rules = getCompatibilityRules();
  const apps = getApps();

  const getAppName = (appId: string) =>
    apps.find((a) => a.appId === appId)?.name || appId;

  return (
    <div>
      <PageHeader
        title="Compatibility"
        description="Version compatibility rules between applications"
      />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>App A</TableHead>
            <TableHead>Version Range</TableHead>
            <TableHead>App B</TableHead>
            <TableHead>Version Range</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead>Evidence</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rules.map((rule, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">
                <Link href={`/apps/${rule.appA}`} className="hover:underline">
                  {getAppName(rule.appA)}
                </Link>
              </TableCell>
              <TableCell className="font-mono text-sm">{rule.rangeA}</TableCell>
              <TableCell className="font-medium">
                <Link href={`/apps/${rule.appB}`} className="hover:underline">
                  {getAppName(rule.appB)}
                </Link>
              </TableCell>
              <TableCell className="font-mono text-sm">{rule.rangeB}</TableCell>
              <TableCell>
                <StatusBadge status={rule.status} />
              </TableCell>
              <TableCell className="max-w-xs">
                {rule.notes || "—"}
              </TableCell>
              <TableCell>
                {rule.evidenceLink ? (
                  <a
                    href={rule.evidenceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
