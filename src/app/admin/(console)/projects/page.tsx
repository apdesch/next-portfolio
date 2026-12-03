import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { type FC, Suspense } from "react";
import AdminPageLoading from "@/components/admin/AdminPageLoading";
import getAdminHomepageSections from "@/db/admin/getAdminHomepageSections";
import getAdminProjects, {
  type AdminProjectCard,
} from "@/db/admin/getAdminProjects";
import adminButtonClassName from "@/lib/adminButtonClassName";
import adminCardClassName from "@/lib/adminCardClassName";
import projectCategoryLabels from "@/lib/projectCategoryLabels";

// Dates are stored as YYYY-MM-DD; UTC keeps the month from shifting in other time zones.
const formatProjectDate = (date: string): string =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

type ProjectCardsProps = {
  projects: AdminProjectCard[];
};

const ProjectCards: FC<ProjectCardsProps> = ({ projects }) => (
  <ul className="m-0 grid list-none gap-4 p-0 @xl:grid-cols-2 @4xl:grid-cols-3">
    {projects.map((project) => (
      <li key={project.id}>
        <Link
          href={`/admin/projects/${project.id}`}
          className={`${adminCardClassName} block overflow-hidden hover:border-admin-accent dark:hover:border-admin-accent-dark`}
        >
          <Image
            src={project.imageSrc}
            alt=""
            width={project.imageWidth}
            height={project.imageHeight}
            sizes="(min-width: 54em) 20em, 100vw"
            className="aspect-3/2 w-full object-cover"
          />
          <div className="p-4">
            <h3 className="m-0 text-base font-semibold">{project.title}</h3>
            <p className="m-0 text-sm opacity-70">
              {projectCategoryLabels[project.category]} ·{" "}
              {formatProjectDate(project.date)}
            </p>
          </div>
        </Link>
      </li>
    ))}
  </ul>
);

// Grouped by home page section, in home page order; newest first inside each, as on the site.
const AdminProjectsContent: FC = async () => {
  const [projects, sections] = await Promise.all([
    getAdminProjects(),
    getAdminHomepageSections(),
  ]);
  const projectSections = sections.filter(
    (section) => section.kind === "projects",
  );

  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="m-0 text-2xl font-semibold">Projects</h1>
          <p className="m-0 text-sm opacity-70">
            {projects.length} projects in {projectSections.length} sections, in
            home page order
          </p>
        </div>
        <Link href="/admin/projects/new" className={adminButtonClassName}>
          New project
        </Link>
      </div>
      {projectSections.map((section) => {
        const sectionProjects = projects.filter(
          (project) => project.sectionId === section.id,
        );
        return (
          <section key={section.id} className="mt-8 first:mt-0">
            <h2 className="mt-0 mb-3 text-lg font-semibold">
              {section.title}{" "}
              <span className="text-sm font-normal opacity-60">
                ({sectionProjects.length})
              </span>
            </h2>
            {sectionProjects.length === 0 ? (
              <p className="m-0 text-sm opacity-70">
                No projects yet, so it&rsquo;s hidden on the home page.
              </p>
            ) : (
              <ProjectCards projects={sectionProjects} />
            )}
          </section>
        );
      })}
    </div>
  );
};

// Its own Suspense boundary, so opening this page from anywhere in the admin shows the
// placeholder at once instead of waiting for its data (see AdminPageLoading.tsx).
const AdminProjectsPage: FC = () => (
  <Suspense fallback={<AdminPageLoading />}>
    <AdminProjectsContent />
  </Suspense>
);

export const metadata: Metadata = { title: "Projects" };

export default AdminProjectsPage;
