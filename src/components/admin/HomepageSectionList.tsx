"use client";

import { type FC, startTransition, useOptimistic } from "react";
import ConfirmDeleteButton from "@/components/admin/ConfirmDeleteButton";
import HomepageSectionTitleForm from "@/components/admin/HomepageSectionTitleForm";
import MoveButtons from "@/components/admin/MoveButtons";
import type { AdminHomepageSectionSummary } from "@/db/admin/getAdminHomepageSectionSummaries";
import type { HomepageSectionKind } from "@/db/tables/homepageSectionKind";
import adminCardClassName from "@/lib/adminCardClassName";
import type { MoveDirection } from "@/lib/findNeighbor";
import moveItem from "@/lib/moveItem";
import type { HomepageSectionFormState } from "@/lib/parseHomepageSectionForm";

const kindLabels: Record<HomepageSectionKind, string> = {
  videos: "Videos",
  projects: "Projects",
  gallery: "Gallery",
};

const itemNouns: Record<HomepageSectionKind, [string, string]> = {
  videos: ["video", "videos"],
  projects: ["project", "projects"],
  gallery: ["photo", "photos"],
};

const formatItemCount = (section: AdminHomepageSectionSummary): string => {
  if (section.itemCount === 0) return "Empty, so hidden on the home page";
  const [singular, plural] = itemNouns[section.kind];
  return `${section.itemCount} ${section.itemCount === 1 ? singular : plural}`;
};

type SectionMove = { sectionId: number; direction: MoveDirection };

type HomepageSectionListProps = {
  sections: AdminHomepageSectionSummary[];
  moveSection: (sectionId: number, direction: MoveDirection) => Promise<void>;
  renameSection: (
    sectionId: number,
    previousState: HomepageSectionFormState,
    formData: FormData,
  ) => Promise<HomepageSectionFormState>;
  deleteSection: (sectionId: number) => Promise<void>;
};

// Top to bottom as on the home page. Moves show at once (useOptimistic) while the server
// saves them, as in the video list. Only empty projects and gallery sections can be
// deleted; the server checks again.
const HomepageSectionList: FC<HomepageSectionListProps> = ({
  sections,
  moveSection,
  renameSection,
  deleteSection,
}) => {
  const [orderedSections, showMove] = useOptimistic(
    sections,
    (currentSections: AdminHomepageSectionSummary[], move: SectionMove) =>
      moveItem(currentSections, move.sectionId, move.direction),
  );

  const handleMove = (sectionId: number, direction: MoveDirection): void =>
    startTransition(async () => {
      showMove({ sectionId, direction });
      await moveSection(sectionId, direction);
    });

  return (
    <ol
      className={`${adminCardClassName} m-0 list-none divide-y divide-admin-dark/10 p-0 dark:divide-admin-light/10`}
    >
      {orderedSections.map((section, sectionIndex) => {
        const isDeletable =
          section.kind !== "videos" && section.itemCount === 0;
        return (
          <li key={section.id} className="flex items-start gap-4 p-3">
            <span className="w-6 shrink-0 pt-2 text-right text-sm tabular-nums opacity-70">
              {sectionIndex + 1}
            </span>
            <div className="min-w-0 flex-1">
              <HomepageSectionTitleForm
                key={section.title}
                sectionId={section.id}
                title={section.title}
                saveTitle={renameSection.bind(null, section.id)}
              />
              <p className="mt-1 mb-0 text-xs opacity-60">
                {kindLabels[section.kind]} · {formatItemCount(section)}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3 pt-1">
              {isDeletable && (
                <ConfirmDeleteButton
                  popoverId={`delete-section-${section.id}`}
                  title={`Delete “${section.title}”?`}
                  confirmDelete={() => deleteSection(section.id)}
                >
                  It&rsquo;s empty, so nothing else is removed.
                </ConfirmDeleteButton>
              )}
              <MoveButtons
                orientation="vertical"
                itemName={section.title}
                isFirst={sectionIndex === 0}
                isLast={sectionIndex === orderedSections.length - 1}
                onMoveUp={() => handleMove(section.id, "up")}
                onMoveDown={() => handleMove(section.id, "down")}
              />
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default HomepageSectionList;
