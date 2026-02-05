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
        title="相容性"
        description="應用程式之間的版本相容性規則"
      />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>應用程式 A</TableHead>
            <TableHead>版本範圍</TableHead>
            <TableHead>應用程式 B</TableHead>
            <TableHead>版本範圍</TableHead>
            <TableHead>狀態</TableHead>
            <TableHead>備註</TableHead>
            <TableHead>證據</TableHead>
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
