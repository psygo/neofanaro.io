CREATE TABLE "newsletter_email_events" (
	"id" serial PRIMARY KEY NOT NULL,
	"resend_email_id" text NOT NULL,
	"type" text NOT NULL,
	"recipient" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);