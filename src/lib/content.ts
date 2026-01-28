import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import {
  Product,
  App,
  Release,
  CompatibilityRule,
  DocLink,
  SecuritySummary,
} from './types';

const contentDir = path.join(process.cwd(), 'content');
const releasesDir = path.join(process.cwd(), 'releases');

function readYamlFile<T>(filename: string): T {
  const filePath = path.join(contentDir, filename);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return yaml.load(fileContents) as T;
}

export function getProducts(): Product[] {
  const data = readYamlFile<{ products: Product[] }>('products.yml');
  return data.products;
}

export function getProduct(productId: string): Product | undefined {
  return getProducts().find((p) => p.productId === productId);
}

export function getApps(): App[] {
  const data = readYamlFile<{ apps: App[] }>('apps.yml');
  return data.apps;
}

export function getApp(appId: string): App | undefined {
  return getApps().find((a) => a.appId === appId);
}

export function getAppsByProduct(productId: string): App[] {
  return getApps().filter((a) => a.productId === productId);
}

export async function getReleases(appId?: string): Promise<Release[]> {
  const releases: Release[] = [];

  if (!fs.existsSync(releasesDir)) {
    return releases;
  }

  const appDirs = fs.readdirSync(releasesDir);

  for (const dir of appDirs) {
    if (appId && dir !== appId) continue;

    const appReleasesDir = path.join(releasesDir, dir);
    const stat = fs.statSync(appReleasesDir);

    if (!stat.isDirectory()) continue;

    const files = fs.readdirSync(appReleasesDir).filter((f) => f.endsWith('.md'));

    for (const file of files) {
      const filePath = path.join(appReleasesDir, file);
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContents);

      const processedContent = await remark().use(html).process(content);

      releases.push({
        appId: data.appId || dir,
        version: data.version || file.replace('.md', ''),
        date: data.date,
        channel: data.channel,
        highlights: data.highlights || [],
        breaking: data.breaking || [],
        relatedLinks: data.relatedLinks || [],
        content: processedContent.toString(),
      });
    }
  }

  // Sort by date descending
  return releases.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getRelease(appId: string, version: string): Promise<Release | undefined> {
  const releases = await getReleases(appId);
  return releases.find((r) => r.version === version);
}

export function getCompatibilityRules(): CompatibilityRule[] {
  const data = readYamlFile<{ rules: CompatibilityRule[] }>('compatibility.yml');
  return data.rules;
}

export function getCompatibilityRulesForApp(appId: string): CompatibilityRule[] {
  return getCompatibilityRules().filter(
    (r) => r.appA === appId || r.appB === appId
  );
}

export function getDocs(): DocLink[] {
  const data = readYamlFile<{ docs: DocLink[] }>('docs.yml');
  return data.docs;
}

export function getDocsForProduct(productId: string): DocLink[] {
  return getDocs().filter(
    (d) => d.scope === 'product' && d.scopeId === productId
  );
}

export function getDocsForApp(appId: string): DocLink[] {
  return getDocs().filter((d) => d.scope === 'app' && d.scopeId === appId);
}

export function getSecuritySummaries(): SecuritySummary[] {
  const data = readYamlFile<{ summaries: SecuritySummary[] }>('security.yml');
  return data.summaries;
}

export function getSecuritySummary(appId: string): SecuritySummary | undefined {
  return getSecuritySummaries().find((s) => s.appId === appId);
}

// Helper to get all release params for static generation
export async function getAllReleaseParams(): Promise<{ appId: string; version: string }[]> {
  const releases = await getReleases();
  return releases.map((r) => ({ appId: r.appId, version: r.version }));
}
