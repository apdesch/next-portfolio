"use server";

import { asc, eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { notFound } from "next/navigation";
import getDb from "@/db/getDb";
import homepageSections from "@/db/tables/homepageSections";
import findNeighbor, { type MoveDirection } from "@/lib/findNeighbor";
import isValidId from "@/lib/isValidId";
import requireAdminSession from "@/lib/requireAdminSession";

// The list binds the section's ID and the direction. The two position updates run as one
// batch, which Neon applies as a single transaction: both happen or neither does.
const moveHomepageSection = async (
  sectionId: number,
  direction: MoveDirection,
): Promise<void> => {
  await requireAdminSession();
  if (!isValidId(sectionId) || !["up", "down"].includes(direction)) notFound();

  const database = getDb();
  const orderedSections = await database
    .select({ id: homepageSections.id, position: homepageSections.position })
    .from(homepageSections)
    .orderBy(asc(homepageSections.position));
  const section = orderedSections.find(
    (orderedSection) => orderedSection.id === sectionId,
  );
  const neighbor = findNeighbor(orderedSections, sectionId, direction);
  if (!section || !neighbor) return;

  await database.batch([
    database
      .update(homepageSections)
      .set({ position: neighbor.position })
      .where(eq(homepageSections.id, section.id)),
    database
      .update(homepageSections)
      .set({ position: section.position })
      .where(eq(homepageSections.id, neighbor.id)),
  ]);
  updateTag("homepage-sections");
};

export default moveHomepageSection;
