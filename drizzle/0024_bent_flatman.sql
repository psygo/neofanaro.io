CREATE TABLE "series" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title_en" text NOT NULL,
	"title_pt" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "articles" ALTER COLUMN "date" SET DEFAULT '2026-12-01';--> statement-breakpoint
ALTER TABLE "games" ALTER COLUMN "date" SET DEFAULT '2026-12-01';--> statement-breakpoint
ALTER TABLE "articles" ADD COLUMN "series_id" integer;--> statement-breakpoint
CREATE UNIQUE INDEX "series_slug_idx" ON "series" USING btree ("slug");