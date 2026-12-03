import type { Metadata } from "next";
import { type FC, Suspense } from "react";
import createHomepageSection from "@/app/admin/(console)/homepage/createHomepageSection";
import deleteHomepageSection from "@/app/admin/(console)/homepage/deleteHomepageSection";
import moveHomepageSection from "@/app/admin/(console)/homepage/moveHomepageSection";
import renameHomepageSection from "@/app/admin/(console)/homepage/renameHomepageSection";
import AdminPageLoading from "@/components/admin/AdminPageLoading";
import HomepageSectionList from "@/components/admin/HomepageSectionList";
import NewHomepageSectionForm from "@/components/admin/NewHomepageSectionForm";
import getAdminHomepageSectionSummaries from "@/db/admin/getAdminHomepageSectionSummaries";

const AdminHomepageContent: FC = async () => {
  const sections = await getAdminHomepageSectionSummaries();

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="mb-6">
        <h1 className="m-0 text-2xl font-semibold">Homepage</h1>
        <p className="m-0 text-sm opacity-70">
          {sections.length} sections, top to bottom. Projects in each section
          are listed newest first.
        </p>
      </div>
      <HomepageSectionList
        sections={sections}
        moveSection={moveHomepageSection}
        renameSection={renameHomepageSection}
        deleteSection={deleteHomepageSection}
      />
      <NewHomepageSectionForm createSection={createHomepageSection} />
    </div>
  );
};

// Its own Suspense boundary, so opening this page from anywhere in the admin shows the
// placeholder at once instead of waiting for its data (see AdminPageLoading.tsx).
const AdminHomepagePage: FC = () => (
  <Suspense fallback={<AdminPageLoading />}>
    <AdminHomepageContent />
  </Suspense>
);

export const metadata: Metadata = { title: "Homepage" };

export default AdminHomepagePage;
