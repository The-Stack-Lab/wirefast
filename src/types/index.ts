export interface WireProject {
  slug: string;
  title: string;
  createdAt: string;
  currentVersion: number;
}

export interface WireVersion {
  projectSlug: string;
  version: number;
  prompt: string;
  code: string;
  views: string[];
  createdAt: string;
  parentVersion?: number;
}
