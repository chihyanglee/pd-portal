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
import { getProducts, getApps, getReleases } from "@/lib/content";

export default async function ProductsPage() {
  const products = getProducts();
  const apps = getApps();
  const releases = await getReleases();

  const productsWithData = products.map((product) => {
    const productApps = apps.filter((a) => a.productId === product.productId);
    const productReleases = releases.filter((r) =>
      productApps.some((a) => a.appId === r.appId)
    );
    const latestRelease = productReleases[0];
    return {
      ...product,
      appCount: productApps.length,
      latestReleaseDate: latestRelease?.date,
    };
  });

  return (
    <div>
      <PageHeader
        title="Products"
        description="All products and their applications"
      />

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Tags</TableHead>
            <TableHead className="text-center">Apps</TableHead>
            <TableHead>Latest Release</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {productsWithData.map((product) => (
            <TableRow key={product.productId}>
              <TableCell className="font-medium">
                <Link
                  href={`/products/${product.productId}`}
                  className="hover:underline"
                >
                  {product.name}
                </Link>
              </TableCell>
              <TableCell>
                <div className="flex gap-1 flex-wrap">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell className="text-center">{product.appCount}</TableCell>
              <TableCell>
                {product.latestReleaseDate
                  ? new Date(product.latestReleaseDate).toLocaleDateString(
                      "en-US",
                      { year: "numeric", month: "short", day: "numeric" }
                    )
                  : "—"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
