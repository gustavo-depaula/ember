-- Partner directories' tokens for sending suggestions: only each token's SHA-256 is kept.
CREATE TABLE `partner_token` (
	`id` text PRIMARY KEY NOT NULL,
	`partner` text NOT NULL,
	`hash` text NOT NULL,
	`created_at` text NOT NULL,
	`revoked_at` text
);
--> statement-breakpoint
CREATE INDEX `partner_token_hash_idx` ON `partner_token` (`hash`);
