import { NextResponse } from "next/server";
import { iterateWireframe } from "@/lib/claude";
import {
  getProject,
  getVersion,
  saveVersion,
  updateProjectVersion,
} from "@/lib/storage";
import type { WireVersion } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { slug, prompt, parentVersion } = body as {
      slug: string;
      prompt: string;
      parentVersion: number;
    };

    if (!slug || !prompt || !parentVersion) {
      return NextResponse.json(
        { error: "slug, prompt, and parentVersion are required" },
        { status: 400 }
      );
    }

    const project = await getProject(slug);
    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    const parent = await getVersion(slug, parentVersion);
    if (!parent) {
      return NextResponse.json(
        { error: "Parent version not found" },
        { status: 404 }
      );
    }

    const { code, views } = await iterateWireframe(parent.code, prompt.trim());
    const newVersionNum = project.currentVersion + 1;

    const version: WireVersion = {
      projectSlug: slug,
      version: newVersionNum,
      prompt: prompt.trim(),
      code,
      views,
      createdAt: new Date().toISOString(),
      parentVersion,
    };

    await saveVersion(version);
    await updateProjectVersion(slug, newVersionNum);

    return NextResponse.json({
      version: newVersionNum,
      code,
      views,
    });
  } catch (error) {
    console.error("Iterate error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to iterate wireframe";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
