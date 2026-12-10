CREATE TYPE "public"."article_status" AS ENUM ('published', 'draft', 'hidden');--> statement-breakpoint
ALTER TABLE "articles" ADD COLUMN "status" "article_status" DEFAULT 'draft' NOT NULL;--> statement-breakpoint
UPDATE "articles" SET "status" = (CASE WHEN "draft" THEN 'draft' ELSE 'published' END)::article_status;--> statement-breakpoint
ALTER TABLE "articles" DROP COLUMN "draft";
