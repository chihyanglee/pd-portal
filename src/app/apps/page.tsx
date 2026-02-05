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
import { PlatformBadge } from "@/components/PlatformBadge";
import { getApps, getProducts } from "@/lib/content";
import { ExternalLink } from "lucide-react";

export default function AppsPage() {
  const apps = getApps();
  const products = getProducts();

  return (
    <div>
      <PageHeader
        title="應用程式"
        description="所有產品的應用程式"
      />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>名稱</TableHead>
            <TableHead>產品</TableHead>
            <TableHead>平台</TableHead>
            <TableHead>最新版本</TableHead>
            <TableHead>程式碼庫</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {apps.map((app) => {
            const product = products.find((p) => p.productId === app.productId);
            return (
              <TableRow key={app.appId}>
                <TableCell className="font-medium">
                  <Link href={`/apps/${app.appId}`} className="hover:underline">
                    {app.name}
                  </Link>
                </TableCell>
                <TableCell>
                  <Link
                    href={`/products/${app.productId}`}
                    className="hover:underline text-muted-foreground"
                  >
                    {product?.name || app.productId}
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
                    <span className="sr-only">程式碼庫</span>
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
