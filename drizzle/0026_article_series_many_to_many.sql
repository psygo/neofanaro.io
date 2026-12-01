CREATE TABLE "article_series_articles" (
	"id" serial PRIMARY KEY NOT NULL,
	"article_id" integer NOT NULL,
	"series_id" integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "article_series_articles_idx" ON "article_series_articles" USING btree ("article_id","series_id");--> statement-breakpoint
ALTER TABLE "articles" DROP COLUMN "series_id";