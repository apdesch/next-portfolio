// One-off: fills empty tables with the placeholder content (and the two real videos).
// Run with `pnpm db:seed`; any table that already has rows is left untouched. The videos
// and projects sections come from the migrations; placeholder galleries get their own.
import { neon } from "@neondatabase/serverless";
import { count, eq, max } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";
import type { PgTable } from "drizzle-orm/pg-core";
import galleryPhotos from "../src/db/tables/galleryPhotos.ts";
import homepageSections from "../src/db/tables/homepageSections.ts";
import projects from "../src/db/tables/projects.ts";
import videos from "../src/db/tables/videos.ts";

// PNG, not placehold.co's default SVG, and no ?text= label (next.config.ts blocks query strings).
const getPlaceholderImageUrl = (width: number, height: number): string =>
  `https://placehold.co/${width}x${height}/png`;

const createPlaceholderProject = (
  projectNumber: number,
  sectionId: number,
): typeof projects.$inferInsert => ({
  title: `Placeholder Project ${projectNumber}`,
  company: null,
  category: "app",
  sectionId,
  description: "One-line description of the project.",
  skills: ["React", "TypeScript"],
  body: "Placeholder text: what the project is, the problem it solved and my role in building it.",
  imageSrc: getPlaceholderImageUrl(1200, 800),
  imageAlt: `Placeholder project ${projectNumber}`,
  imageWidth: 1200,
  imageHeight: 800,
  url: null,
  // Newest first on the page, so project 1 gets the latest date to keep today's order.
  date: `2026-0${4 - projectNumber}-01`,
});

const placeholderVideos: (typeof videos.$inferInsert)[] = [
  {
    youtubeUrl: "https://www.youtube.com/watch?v=4-ZZnb3-eOA",
    description: "B-roll footage for coffee roaster spec ad.",
    position: 1,
  },
  {
    youtubeUrl: "https://www.youtube.com/watch?v=_ksmHf2Zd7Y",
    description: "The Palace of Fine Arts in San Francisco shot on an iPhone.",
    position: 2,
  },
];

const placeholderGallerySizes: readonly [
  string,
  readonly [number, number][],
][] = [
  [
    "Placeholder Gallery 1",
    [
      [1200, 800],
      [800, 1200],
      [1000, 1000],
      [1200, 675],
      [900, 1200],
      [1200, 800],
      [1080, 1350],
      [1200, 900],
    ],
  ],
  [
    "Placeholder Gallery 2",
    [
      [1200, 900],
      [1200, 675],
      [800, 1200],
      [1200, 800],
      [1000, 1000],
      [1200, 800],
    ],
  ],
];

// Each gallery's photos, given the IDs of the sections created for the galleries in order.
const createPlaceholderGalleryPhotos = (
  sectionIds: readonly number[],
): (typeof galleryPhotos.$inferInsert)[] =>
  placeholderGallerySizes
    .flatMap(([galleryTitle, sizes], galleryIndex) =>
      sizes.map(([width, height], index) => ({
        src: getPlaceholderImageUrl(width, height),
        alt: `${galleryTitle} photo ${index + 1}`,
        width,
        height,
        sectionId: sectionIds[galleryIndex],
      })),
    )
    .map((photo, index) => ({ ...photo, position: index + 1 }));

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is missing.");

const database = drizzle({ client: neon(databaseUrl), casing: "snake_case" });

const seedTableIfEmpty = async (
  tableName: string,
  table: PgTable,
  rows: Record<string, unknown>[],
): Promise<void> => {
  const [existing] = await database.select({ rows: count() }).from(table);
  if (existing.rows > 0) {
    console.log(`${tableName}: already has ${existing.rows} rows, skipped.`);
    return;
  }
  await database.insert(table).values(rows);
  console.log(`${tableName}: seeded ${rows.length} rows.`);
};

const getProjectsSectionId = async (): Promise<number> => {
  const [section] = await database
    .select({ id: homepageSections.id })
    .from(homepageSections)
    .where(eq(homepageSections.kind, "projects"))
    .limit(1);
  if (!section) throw new Error("No projects section. Run `pnpm db:migrate`.");
  return section.id;
};

// Adds the placeholder galleries after the existing sections and returns their IDs.
const createPlaceholderGallerySections = async (): Promise<number[]> => {
  const [last] = await database
    .select({ position: max(homepageSections.position) })
    .from(homepageSections);
  const createdSections = await database
    .insert(homepageSections)
    .values(
      placeholderGallerySizes.map(
        (
          [galleryTitle],
          galleryIndex,
        ): typeof homepageSections.$inferInsert => ({
          kind: "gallery",
          title: galleryTitle,
          position: (last?.position ?? 0) + galleryIndex + 1,
        }),
      ),
    )
    .returning({ id: homepageSections.id });
  return createdSections.map((section) => section.id);
};

const projectsSectionId = await getProjectsSectionId();
await seedTableIfEmpty(
  "projects",
  projects,
  [1, 2, 3].map((projectNumber) =>
    createPlaceholderProject(projectNumber, projectsSectionId),
  ),
);
await seedTableIfEmpty("videos", videos, placeholderVideos);

const [existingPhotos] = await database
  .select({ rows: count() })
  .from(galleryPhotos);
if (existingPhotos.rows > 0) {
  console.log(
    `gallery_photos: already has ${existingPhotos.rows} rows, skipped.`,
  );
} else {
  const gallerySectionIds = await createPlaceholderGallerySections();
  await seedTableIfEmpty(
    "gallery_photos",
    galleryPhotos,
    createPlaceholderGalleryPhotos(gallerySectionIds),
  );
}
