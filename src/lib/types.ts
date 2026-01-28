export interface Owner {
  name: string;
  email: string;
  role: string;
}

export interface Product {
  productId: string;
  name: string;
  description: string;
  owners: Owner[];
  tags: string[];
  apps: string[];
}

export interface App {
  appId: string;
  productId: string;
  name: string;
  platform: string;
  description: string;
  repoUrl: string;
  latestVersion: string;
  docsRootUrl?: string;
}

export interface RelatedLink {
  title: string;
  url: string;
}

export interface Release {
  appId: string;
  version: string;
  date: string;
  channel?: string;
  highlights: string[];
  breaking: string[];
  relatedLinks: RelatedLink[];
  content: string;
}

export type CompatibilityStatus = 'compatible' | 'incompatible' | 'unverified';

export interface CompatibilityRule {
  appA: string;
  rangeA: string;
  appB: string;
  rangeB: string;
  status: CompatibilityStatus;
  notes?: string;
  evidenceLink?: string;
}

export type DocType = 'Guide' | 'API' | 'Runbook' | 'ADR';

export interface DocLink {
  scope: 'product' | 'app';
  scopeId: string;
  title: string;
  type: DocType;
  url: string;
  owner?: string;
}

export interface VulnerabilityCounts {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface SecuritySummary {
  appId: string;
  lastScanDate: string;
  tool: string;
  counts: VulnerabilityCounts;
  reportUrl: string;
}
