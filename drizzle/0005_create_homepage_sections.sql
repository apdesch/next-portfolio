CREATE TYPE "public"."homepage_section_kind" AS ENUM('videos', 'projects', 'gallery');--> statement-breakpoint
CREATE TABLE "homepage_sections" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "homepage_sections_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"kind" "homepage_section_kind" NOT NULL,
	"title" text NOT NULL,
	"position" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
-- Hand-edited: the new columns start empty, are filled from the existing rows, then become
-- required, so the home page looks the same after this migration.
ALTER TABLE "gallery_photos" ADD COLUMN "section_id" integer;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "section_id" integer;--> statement-breakpoint
INSERT INTO "homepage_sections" ("kind", "title", "position") VALUES ('videos', 'Videos', 1), ('projects', 'Engineering Work', 2);--> statement-breakpoint
-- One gallery section per existing gallery, in today's order (each gallery's first photo).
INSERT INTO "homepage_sections" ("kind", "title", "position")
SELECT 'gallery', "category", 2 + row_number() OVER (ORDER BY min("position"))
FROM "gallery_photos"
GROUP BY "category";--> statement-breakpoint
UPDATE "projects" SET "section_id" = (SELECT "id" FROM "homepage_sections" WHERE "kind" = 'projects');--> statement-breakpoint
UPDATE "gallery_photos" SET "section_id" = "homepage_sections"."id"
FROM "homepage_sections"
WHERE "homepage_sections"."kind" = 'gallery' AND "homepage_sections"."title" = "gallery_photos"."category";--> statement-breakpoint
ALTER TABLE "gallery_photos" ALTER COLUMN "section_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "projects" ALTER COLUMN "section_id" SET NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "homepage_sections_one_videos_section" ON "homepage_sections" USING btree ("kind") WHERE "homepage_sections"."kind" = 'videos';--> statement-breakpoint
ALTER TABLE "gallery_photos" ADD CONSTRAINT "gallery_photos_section_id_homepage_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."homepage_sections"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "projects" ADD CONSTRAINT "projects_section_id_homepage_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."homepage_sections"("id") ON DELETE no action ON UPDATE no action;