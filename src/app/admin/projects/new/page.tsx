import { requireAdmin } from "@/lib/dal";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default async function NewProject() {
  await requireAdmin();
  return (
    <>
      <h2 className="mb-6 text-xl font-semibold tracking-tight">New project</h2>
      <ProjectForm />
    </>
  );
}
