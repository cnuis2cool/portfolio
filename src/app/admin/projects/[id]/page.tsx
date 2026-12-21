import { requireAdmin } from "@/lib/dal";
import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { getProjectForAdmin } from "@/lib/data";

export default async function EditProject({ params }: PageProps<"/admin/projects/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const project = await getProjectForAdmin(id);
  if (!project) notFound();
  return (
    <>
      <h2 className="mb-6 text-xl font-semibold tracking-tight">Edit “{project.title}”</h2>
      <ProjectForm key={project.updatedAt} project={project} />
    </>
  );
}
