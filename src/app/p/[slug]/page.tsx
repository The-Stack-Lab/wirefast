import { notFound } from "next/navigation";
import { getProject, getVersion, getVersionList } from "@/lib/storage";
import ProjectView from "./project-view";

export default async function ProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ v?: string }>;
}) {
  const { slug } = await params;
  const { v } = await searchParams;

  const project = await getProject(slug);
  if (!project) notFound();

  const requestedVersion = v ? parseInt(v, 10) : project.currentVersion;
  const version = await getVersion(slug, requestedVersion);
  if (!version) notFound();

  const versions = await getVersionList(slug);

  return (
    <ProjectView
      project={project}
      version={version}
      versions={versions}
    />
  );
}
