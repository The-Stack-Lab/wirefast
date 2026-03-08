import { NextResponse } from "next/server";
import { generateWireframe } from "@/lib/claude";
import { createProject, saveVersion } from "@/lib/storage";
import { generateSlug } from "@/lib/slug";
import type { WireProject, WireVersion } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const prompt: string = body.prompt;

    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const { code, title, views } = await generateWireframe(prompt.trim());
    const slug = generateSlug();
    const now = new Date().toISOString();

    const project: WireProject = {
      slug,
      title,
      createdAt: now,
      currentVersion: 1,
    };

    const version: WireVersion = {
      projectSlug: slug,
      version: 1,
      prompt: prompt.trim(),
      code,
      views,
      createdAt: now,
    };

    await createProject(project);
    await saveVersion(version);

    return NextResponse.json({
      slug,
      title,
      code,
      views,
      version: 1,
    });
  } catch (error) {
    console.error("Generate error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to generate wireframe";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
