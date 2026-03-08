import { NextResponse } from "next/server";
import { getProject, getVersionList, getVersion } from "@/lib/storage";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const project = await getProject(slug);

    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    const versions = await getVersionList(slug);
    const currentVersion = await getVersion(slug, project.currentVersion);

    return NextResponse.json({
      project,
      versions,
      currentVersion,
    });
  } catch (error) {
    console.error("Project fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 }
    );
  }
}
