import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/PageHeader";
import { DocTypeBadge } from "@/components/DocTypeBadge";
import { getDocs, getProducts, getApps } from "@/lib/content";
import { ExternalLink } from "lucide-react";

export default function DocsPage() {
  const docs = getDocs();
  const products = getProducts();
  const apps = getApps();

  const productDocs = docs.filter((d) => d.scope === "product");
  const appDocs = docs.filter((d) => d.scope === "app");

  const groupedAppDocs = apps.map((app) => ({
    app,
    docs: appDocs.filter((d) => d.scopeId === app.appId),
  })).filter((g) => g.docs.length > 0);

  return (
    <div>
      <PageHeader
        title="Documentation"
        description="Curated documentation links organized by product and app"
      />

      {/* Product-level docs */}
      {products.map((product) => {
        const pDocs = productDocs.filter((d) => d.scopeId === product.productId);
        if (pDocs.length === 0) return null;

        return (
          <section key={product.productId} className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              <Link
                href={`/products/${product.productId}`}
                className="hover:underline"
              >
                {product.name}
              </Link>
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pDocs.map((doc, index) => (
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
          </section>
        );
      })}

      {/* App-level docs */}
      {groupedAppDocs.map(({ app, docs: aDocs }) => (
        <section key={app.appId} className="mb-8">
          <h2 className="text-xl font-semibold mb-4">
            <Link href={`/apps/${app.appId}`} className="hover:underline">
              {app.name}
            </Link>
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {aDocs.map((doc, index) => (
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
        </section>
      ))}
    </div>
  );
}
