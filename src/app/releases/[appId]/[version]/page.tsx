import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/PageHeader";
import { ChannelBadge } from "@/components/ChannelBadge";
import { getRelease, getAllReleaseParams, getApp } from "@/lib/content";
import { ExternalLink } from "lucide-react";

export async function generateStaticParams() {
  const params = await getAllReleaseParams();
  return params;
}

interface Props {
  params: Promise<{ appId: string; version: string }>;
}

export default async function ReleaseDetailPage({ params }: Props) {
  const { appId, version } = await params;
  const release = await getRelease(appId, version);

  if (!release) {
    notFound();
  }

  const app = getApp(appId);

  const formattedDate = new Date(release.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <PageHeader
        title={`${app?.name || appId} v${release.version}`}
      >
        <div className="flex gap-2">
          <ChannelBadge channel={release.channel} />
          {release.breaking.length > 0 && (
            <Badge variant="destructive">Breaking Changes</Badge>
          )}
        </div>
      </PageHeader>

      <div className="mb-6 text-muted-foreground">
        <p>
          Released on {formattedDate} •{" "}
          <Link href={`/apps/${appId}`} className="hover:underline">
            {app?.name || appId}
          </Link>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {/* Release Content */}
          <Card>
            <CardContent className="pt-6">
              <div
                className="prose prose-zinc dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: release.content }}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Highlights */}
          {release.highlights.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Highlights</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {release.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-muted-foreground">
                      • {highlight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Breaking Changes */}
          {release.breaking.length > 0 && (
            <Card className="border-destructive">
              <CardHeader>
                <CardTitle className="text-base text-destructive">
                  Breaking Changes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {release.breaking.map((item, i) => (
                    <li key={i} className="text-sm">
                      • {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Related Links */}
          {release.relatedLinks.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Related Links</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {release.relatedLinks.map((link, i) => (
                    <li key={i}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm flex items-center gap-1 hover:underline"
                      >
                        {link.title}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
