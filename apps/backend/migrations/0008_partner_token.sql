-- Partner directories' tokens for sending suggestions: only each token's SHA-256 is kept, and the
-- token itself only while a one-time link to it waits to be opened.
CREATE TABLE `partner_token` (
	`id` text PRIMARY KEY NOT NULL,
	`partner` text NOT NULL,
	`hash` text NOT NULL,
	`created_at` text NOT NULL,
	`revoked_at` text,
	`link_hash` text,
	`link_token` text,
	`link_expires_at` text,
	`link_opened_at` text
);
--> statement-breakpoint
CREATE INDEX `partner_token_hash_idx` ON `partner_token` (`hash`);
--> statement-breakpoint
CREATE INDEX `partner_token_link_idx` ON `partner_token` (`link_hash`);
