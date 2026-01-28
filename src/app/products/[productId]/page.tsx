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
import { StatusBadge } from "@/components/StatusBadge";
import { ReleaseCard } from "@/components/ReleaseCard";
import {
  getProducts,
  getProduct,
  getAppsByProduct,
  getReleases,
  getCompatibilityRules,
} from "@/lib/content";
import { ExternalLink } from "lucide-react";

export function generateStaticParams() {
  const products = getProducts();
  return products.map((product) => ({
    productId: product.productId,
  }));
}

interface Props {
  params: Promise<{ productId: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { productId } = await params;
  const product = getProduct(productId);

  if (!product) {
    notFound();
  }

  const apps = getAppsByProduct(productId);
  const allReleases = await getReleases();
  const productReleases = allReleases.filter((r) =>
    apps.some((a) => a.appId === r.appId)
  );
  const compatibilityRules = getCompatibilityRules().filter(
    (r) =>
      apps.some((a) => a.appId === r.appA) &&
      apps.some((a) => a.appId === r.appB)
  );

  const getAppName = (appId: string) =>
    apps.find((a) => a.appId === appId)?.name || appId;

  return (
    <div>
      <PageHeader title={product.name}>
        <div className="flex gap-2">
          {product.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </PageHeader>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="apps">Apps ({apps.length})</TabsTrigger>
          <TabsTrigger value="releases">Releases ({productReleases.length})</TabsTrigger>
          <TabsTrigger value="compatibility">Compatibility</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-line">
                  {product.description}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Owners</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {product.owners.map((owner) => (
                    <li key={owner.email}>
                      <p className="font-medium">{owner.name}</p>
                      <p className="text-sm text-muted-foreground">{owner.role}</p>
                      <a
                        href={`mailto:${owner.email}`}
                        className="text-sm text-muted-foreground hover:underline"
                      >
                        {owner.email}
                      </a>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="apps" className="mt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead>Latest Version</TableHead>
                <TableHead>Repository</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {apps.map((app) => (
                <TableRow key={app.appId}>
                  <TableCell className="font-medium">
                    <Link href={`/apps/${app.appId}`} className="hover:underline">
                      {app.name}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <PlatformBadge platform={app.platform} />
                  </TableCell>
                  <TableCell>
                    <Link
                      href={`/releases/${app.appId}/${app.latestVersion}`}
                      className="hover:underline"
                    >
                      v{app.latestVersion}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <a
                      href={app.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TabsContent>

        <TabsContent value="releases" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {productReleases.slice(0, 9).map((release) => {
              const app = apps.find((a) => a.appId === release.appId);
              return (
                <ReleaseCard
                  key={`${release.appId}-${release.version}`}
                  release={release}
                  app={app}
                />
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="compatibility" className="mt-6">
          {compatibilityRules.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>App A</TableHead>
                  <TableHead>Range</TableHead>
                  <TableHead>App B</TableHead>
                  <TableHead>Range</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {compatibilityRules.map((rule, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">
                      {getAppName(rule.appA)}
                    </TableCell>
                    <TableCell className="font-mono text-sm">{rule.rangeA}</TableCell>
                    <TableCell className="font-medium">
                      {getAppName(rule.appB)}
                    </TableCell>
                    <TableCell className="font-mono text-sm">{rule.rangeB}</TableCell>
                    <TableCell>
                      <StatusBadge status={rule.status} />
                    </TableCell>
                    <TableCell className="max-w-xs">{rule.notes || "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-muted-foreground">No compatibility rules defined within this product.</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
