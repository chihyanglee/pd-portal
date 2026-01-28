import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/PageHeader";
import { ReleaseCard } from "@/components/ReleaseCard";
import { AlertCard } from "@/components/AlertCard";
import { SeverityBadge } from "@/components/SeverityBadge";
import { getApps, getReleases, getSecuritySummaries, getCompatibilityRules } from "@/lib/content";

export default async function Dashboard() {
  const apps = getApps();
  const releases = await getReleases();
  const securitySummaries = getSecuritySummaries();
  const compatibilityRules = getCompatibilityRules();

  const recentReleases = releases.slice(0, 6);
  const criticalVulns = securitySummaries.filter((s) => s.counts.critical > 0);
  const incompatibleRules = compatibilityRules.filter((r) => r.status === "incompatible");

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of products, apps, and recent releases"
      />

      {/* Alerts Section */}
      {(criticalVulns.length > 0 || incompatibleRules.length > 0) && (
        <div className="space-y-4 mb-8">
          {criticalVulns.map((vuln) => {
            const app = apps.find((a) => a.appId === vuln.appId);
            return (
              <AlertCard key={vuln.appId} type="error" title="Critical Vulnerability">
                <Link href={`/apps/${vuln.appId}`} className="font-medium hover:underline">
                  {app?.name || vuln.appId}
                </Link>{" "}
                has {vuln.counts.critical} critical vulnerabilit{vuln.counts.critical > 1 ? "ies" : "y"}.{" "}
                <a
                  href={vuln.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  View report
                </a>
              </AlertCard>
            );
          })}
          {incompatibleRules.length > 0 && (
            <AlertCard type="warning" title="Compatibility Issues">
              {incompatibleRules.length} incompatible version combination
              {incompatibleRules.length > 1 ? "s" : ""} detected.{" "}
              <Link href="/compatibility" className="underline">
                View details
              </Link>
            </AlertCard>
          )}
        </div>
      )}

      {/* App Version Cards */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Latest Versions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {apps.map((app) => {
            const security = securitySummaries.find((s) => s.appId === app.appId);
            return (
              <Card key={app.appId}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">
                    <Link href={`/apps/${app.appId}`} className="hover:underline">
                      {app.name}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold">v{app.latestVersion}</p>
                      <p className="text-sm text-muted-foreground">{app.platform}</p>
                    </div>
                    {security && security.counts.critical > 0 && (
                      <SeverityBadge severity="critical" count={security.counts.critical} />
                    )}
                    {security && security.counts.critical === 0 && security.counts.high > 0 && (
                      <SeverityBadge severity="high" count={security.counts.high} />
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Recent Releases */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Recent Releases</h2>
          <Link href="/releases" className="text-sm text-muted-foreground hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recentReleases.map((release) => {
            const app = apps.find((a) => a.appId === release.appId);
            return (
              <ReleaseCard key={`${release.appId}-${release.version}`} release={release} app={app} />
            );
          })}
        </div>
      </section>
    </div>
  );
}
