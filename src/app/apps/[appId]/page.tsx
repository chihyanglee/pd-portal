import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/components/PageHeader";
import { PlatformBadge } from "@/components/PlatformBadge";
import { ChannelBadge } from "@/components/ChannelBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { SeverityBadge } from "@/components/SeverityBadge";
import { DocTypeBadge } from "@/components/DocTypeBadge";
import {
  getApps,
  getApp,
  getProduct,
  getReleases,
  getDocsForApp,
  getSecuritySummary,
  getCompatibilityRulesForApp,
} from "@/lib/content";
import { ExternalLink } from "lucide-react";

export function generateStaticParams() {
  const apps = getApps();
  return apps.map((app) => ({
    appId: app.appId,
  }));
}

interface Props {
  params: Promise<{ appId: string }>;
}

export default async function AppDetailPage({ params }: Props) {
  const { appId } = await params;
  const app = getApp(appId);

  if (!app) {
    notFound();
  }

  const product = getProduct(app.productId);
  const releases = await getReleases(appId);
  const docs = getDocsForApp(appId);
  const security = getSecuritySummary(appId);
  const compatibilityRules = getCompatibilityRulesForApp(appId);
  const allApps = getApps();

  const getAppName = (id: string) =>
    allApps.find((a) => a.appId === id)?.name || id;

  return (
    <div>
      <PageHeader title={app.name}>
        <PlatformBadge platform={app.platform} />
      </PageHeader>

      <div className="mb-6">
        <p className="text-muted-foreground">
          Part of{" "}
          <Link
            href={`/products/${app.productId}`}
            className="font-medium hover:underline"
          >
            {product?.name || app.productId}
          </Link>
        </p>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="releases">Releases ({releases.length})</TabsTrigger>
          <TabsTrigger value="docs">Docs ({docs.length})</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="compatibility">Compatibility</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Latest Version</p>
                  <p className="text-xl font-bold">v{app.latestVersion}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Platform</p>
                  <p>{app.platform}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Repository</p>
                  <a
                    href={app.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:underline"
                  >
                    {app.repoUrl}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                {app.docsRootUrl && (
                  <div>
                    <p className="text-sm text-muted-foreground">Documentation</p>
                    <a
                      href={app.docsRootUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 hover:underline"
                    >
                      {app.docsRootUrl}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-line">
                  {app.description}
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="releases" className="mt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Version</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Channel</TableHead>
                <TableHead>Breaking</TableHead>
                <TableHead>Highlights</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {releases.map((release) => (
                <TableRow key={release.version}>
                  <TableCell className="font-mono">
                    <Link
                      href={`/releases/${release.appId}/${release.version}`}
                      className="hover:underline"
                    >
                      v{release.version}
                    </Link>
                  </TableCell>
                  <TableCell>
                    {new Date(release.date).toLocaleDateString("en-US", {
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
                      <Badge variant="destructive">Yes</Badge>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="max-w-md truncate">
                    {release.highlights[0] || "—"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="docs" className="mt-6">
          {docs.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {docs.map((doc, index) => (
                <Card key={index}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">
                        <a
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline flex items-center gap-2"
                        >
                          {doc.title}
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </CardTitle>
                      <DocTypeBadge type={doc.type} />
                    </div>
                  </CardHeader>
                  {doc.owner && (
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Owner: {doc.owner}
                      </p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No documentation links available.</p>
          )}
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          {security ? (
            <Card>
              <CardHeader>
                <CardTitle>Security Scan Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground">Last Scan</p>
                    <p>
                      {new Date(security.lastScanDate).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tool</p>
                    <p>{security.tool}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">Vulnerabilities</p>
                  <div className="flex gap-2 flex-wrap">
                    <SeverityBadge severity="critical" count={security.counts.critical} />
                    <SeverityBadge severity="high" count={security.counts.high} />
                    <SeverityBadge severity="medium" count={security.counts.medium} />
                    <SeverityBadge severity="low" count={security.counts.low} />
                  </div>
                </div>

                <div>
                  <a
                    href={security.reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    View Full Report
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </CardContent>
            </Card>
          ) : (
            <p className="text-muted-foreground">No security scan data available.</p>
          )}
        </TabsContent>

        <TabsContent value="compatibility" className="mt-6">
          {compatibilityRules.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Other App</TableHead>
                  <TableHead>This App Range</TableHead>
                  <TableHead>Other Range</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {compatibilityRules.map((rule, index) => {
                  const isAppA = rule.appA === appId;
                  const otherApp = isAppA ? rule.appB : rule.appA;
                  const thisRange = isAppA ? rule.rangeA : rule.rangeB;
                  const otherRange = isAppA ? rule.rangeB : rule.rangeA;

                  return (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        <Link href={`/apps/${otherApp}`} className="hover:underline">
                          {getAppName(otherApp)}
                        </Link>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{thisRange}</TableCell>
                      <TableCell className="font-mono text-sm">{otherRange}</TableCell>
                      <TableCell>
                        <StatusBadge status={rule.status} />
                      </TableCell>
                      <TableCell className="max-w-xs">{rule.notes || "—"}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          ) : (
            <p className="text-muted-foreground">No compatibility rules defined for this app.</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
