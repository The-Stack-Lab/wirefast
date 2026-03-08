import type { WireProject, WireVersion } from "@/types";

// ---------------------------------------------------------------------------
// In-memory fallback store for local dev (when Vercel KV/Blob aren't set)
// ---------------------------------------------------------------------------
const memProjects = new Map<string, WireProject>();
const memVersions = new Map<string, WireVersion>(); // key: `${slug}:${version}`

function versionKey(slug: string, version: number): string {
  return `${slug}:${version}`;
}

const useMemory =
  !process.env.KV_REST_API_URL || !process.env.BLOB_READ_WRITE_TOKEN;

// ---------------------------------------------------------------------------
// Dynamic imports — only loaded when env vars are present
// ---------------------------------------------------------------------------
async function kv() {
  const { kv } = await import("@vercel/kv");
  return kv;
}

async function blob() {
  return import("@vercel/blob");
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export async function createProject(project: WireProject): Promise<void> {
  if (useMemory) {
    memProjects.set(project.slug, project);
    return;
  }
  const store = await kv();
  await store.set(`project:${project.slug}`, project);
}

export async function getProject(slug: string): Promise<WireProject | null> {
  if (useMemory) {
    return memProjects.get(slug) ?? null;
  }
  const store = await kv();
  return store.get<WireProject>(`project:${slug}`);
}

export async function updateProjectVersion(
  slug: string,
  version: number
): Promise<void> {
  const project = await getProject(slug);
  if (!project) return;
  project.currentVersion = version;
  if (useMemory) {
    memProjects.set(slug, project);
    return;
  }
  const store = await kv();
  await store.set(`project:${slug}`, project);
}

export async function saveVersion(v: WireVersion): Promise<void> {
  if (useMemory) {
    memVersions.set(versionKey(v.projectSlug, v.version), v);
    return;
  }
  const { put } = await blob();
  const path = `wireframes/${v.projectSlug}/v${v.version}.json`;
  await put(path, JSON.stringify(v), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
  });
}

export async function getVersion(
  slug: string,
  version: number
): Promise<WireVersion | null> {
  if (useMemory) {
    return memVersions.get(versionKey(slug, version)) ?? null;
  }
  const { list } = await blob();
  const path = `wireframes/${slug}/v${version}.json`;
  const { blobs } = await list({ prefix: path });
  if (blobs.length === 0) return null;
  const res = await fetch(blobs[0].url);
  return res.json() as Promise<WireVersion>;
}

export async function getVersionList(slug: string): Promise<number[]> {
  if (useMemory) {
    const versions: number[] = [];
    for (const [key] of memVersions) {
      if (key.startsWith(`${slug}:`)) {
        versions.push(parseInt(key.split(":")[1], 10));
      }
    }
    return versions.sort((a, b) => a - b);
  }
  const { list } = await blob();
  const { blobs } = await list({ prefix: `wireframes/${slug}/` });
  return blobs
    .map((b) => {
      const match = b.pathname.match(/v(\d+)\.json$/);
      return match ? parseInt(match[1], 10) : null;
    })
    .filter((n): n is number => n !== null)
    .sort((a, b) => a - b);
}
