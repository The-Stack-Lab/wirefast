"use client";

import { useState } from "react";
import Link from "next/link";
import WireframeRenderer from "@/components/wireframe-renderer";
import VersionSwitcher from "@/components/version-switcher";
import ShareButton from "@/components/share-button";
import PromptInput from "@/components/prompt-input";
import type { WireProject, WireVersion } from "@/types";

interface EditViewProps {
  project: WireProject;
  initialVersion: WireVersion;
  versions: number[];
}

export default function EditView({
  project,
  initialVersion,
  versions: initialVersions,
}: EditViewProps) {
  const [currentVersion, setCurrentVersion] = useState(initialVersion);
  const [versions, setVersions] = useState(initialVersions);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleIterate(prompt: string) {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/iterate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: project.slug,
          prompt,
          parentVersion: currentVersion.version,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Iteration failed");
      }

      const data = await res.json();
      const newVersion: WireVersion = {
        projectSlug: project.slug,
        version: data.version,
        prompt,
        code: data.code,
        views: data.views,
        createdAt: new Date().toISOString(),
        parentVersion: currentVersion.version,
      };
      setCurrentVersion(newVersion);
      setVersions((prev) => [...prev, data.version]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleVersionChange(v: number) {
    try {
      const res = await fetch(`/api/projects/${project.slug}`);
      if (!res.ok) throw new Error("Failed to load version");
      const data = await res.json();
      const ver = data.currentVersion;
      if (ver && ver.version === v) {
        setCurrentVersion(ver);
      } else {
        // Fetch specific version by reloading the page
        window.location.href = `/p/${project.slug}/edit?v=${v}`;
      }
    } catch {
      window.location.href = `/p/${project.slug}/edit?v=${v}`;
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href={`/p/${project.slug}`}
            className="text-xs font-medium text-stone-400 hover:text-stone-600"
          >
            {project.title}
          </Link>
          <span className="text-stone-300">/</span>
          <span className="text-sm font-medium text-stone-700">Edit</span>
        </div>
        <div className="flex items-center gap-2">
          <VersionSwitcher
            versions={versions}
            current={currentVersion.version}
            onChange={handleVersionChange}
          />
          <ShareButton slug={project.slug} />
        </div>
      </div>

      <WireframeRenderer code={currentVersion.code} />

      <div className="mt-6">
        <PromptInput
          onSubmit={handleIterate}
          loading={loading}
          placeholder="Describe changes... e.g. Add a settings panel, move the nav to the top, add a modal for creating new items"
          buttonText="Iterate"
        />
        {error && (
          <div className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
      </div>

      <div className="mt-3 text-xs text-stone-400">
        v{currentVersion.version} &middot; {currentVersion.prompt}
      </div>
    </div>
  );
}
