import { notFound } from "next/navigation";
import { getProject, getVersion, getVersionList } from "@/lib/storage";
import EditView from "./edit-view";

export default async function EditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = await getProject(slug);
  if (!project) notFound();

  const version = await getVersion(slug, project.currentVersion);
  if (!version) notFound();

  const versions = await getVersionList(slug);

  return (
    <EditView
      project={project}
      initialVersion={version}
      versions={versions}
    />
  );
}
