import type { Metadata } from "next";
import Link from "next/link";
import { type FC, Suspense } from "react";
import createProject from "@/app/admin/(console)/projects/createProject";
import AdminPageLoading from "@/components/admin/AdminPageLoading";
import ProjectForm from "@/components/admin/ProjectForm";
import getAdminHomepageSections from "@/db/admin/getAdminHomepageSections";

const NewProjectContent: FC = async () => {
  const sections = await getAdminHomepageSections();
  const projectSections = sections.filter(
    (section) => section.kind === "projects",
  );

  return (
    <div className="mx-auto max-w-4xl p-6">
      <p className="m-0 text-sm opacity-70">
        <Link href="/admin/projects" className="hover:underline">
          Projects
        </Link>{" "}
        / New project
      </p>
      <h1 className="mt-1 mb-6 text-2xl font-semibold">New project</h1>
      <ProjectForm sections={projectSections} saveProject={createProject} />
    </div>
  );
};

// Its own Suspense boundary, so opening this page from anywhere in the admin shows the
// placeholder at once instead of waiting for its data (see AdminPageLoading.tsx).
const NewProjectPage: FC = () => (
  <Suspense fallback={<AdminPageLoading />}>
    <NewProjectContent />
  </Suspense>
);

export const metadata: Metadata = { title: "New project" };

export default NewProjectPage;
