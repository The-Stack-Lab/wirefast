"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import WireframeRenderer from "@/components/wireframe-renderer";
import VersionSwitcher from "@/components/version-switcher";
import ShareButton from "@/components/share-button";
import type { WireProject, WireVersion } from "@/types";

interface ProjectViewProps {
  project: WireProject;
  version: WireVersion;
  versions: number[];
}

export default function ProjectView({
  project,
  version,
  versions,
}: ProjectViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleVersionChange(v: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("v", String(v));
    router.push(`/p/${project.slug}?${params.toString()}`);
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-xs font-medium text-stone-400 hover:text-stone-600"
          >
            wirefast
          </Link>
          <span className="text-stone-300">/</span>
          <h1 className="text-lg font-semibold text-stone-900">
            {project.title}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <VersionSwitcher
            versions={versions}
            current={version.version}
            onChange={handleVersionChange}
          />
          <ShareButton slug={project.slug} />
          <Link
            href={`/p/${project.slug}/edit`}
            className="rounded-md bg-stone-900 px-3 py-1 text-xs font-medium text-white hover:bg-stone-800"
          >
            Edit
          </Link>
        </div>
      </div>
      <WireframeRenderer code={version.code} />
      <div className="mt-3 text-xs text-stone-400">
        v{version.version} &middot; {version.prompt}
      </div>
    </div>
  );
}
