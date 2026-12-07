-- When each church last changed as the directory serves it, so a copy of the whole directory (the
-- website's deploy keeps one) can ask for only what changed since it was taken: `changedSince` on
-- GET /churches/index. Kept by triggers rather than by each writer, so no way in (the moderation
-- desk, the Lírio desk, an import, a hand-run script) can forget it. A church served whole also
-- carries its parish's and chapels' names, its last confirmation and its last correction, so a
-- change to any of those stamps it too. A stamp whose church is gone records its deletion.
--
-- The stamps live in their own table: a trigger that updated `church` itself would run before the
-- full-text index's insert trigger (SQLite fires the newest first) and corrupt `church_fts`.
-- Churches changed before this migration have no stamp: a copy taken after it is current for them.
CREATE TABLE `church_change` (
	`id` text PRIMARY KEY NOT NULL,
	`changed_at` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `church_change_at_idx` ON `church_change` (`changed_at`);
--> statement-breakpoint
CREATE TRIGGER `church_change_ai` AFTER INSERT ON `church` BEGIN
  INSERT INTO church_change (`id`, `changed_at`)
  SELECT id, strftime('%Y-%m-%dT%H:%M:%fZ', 'now') FROM (SELECT new.id AS id UNION SELECT new.parish_id)
  WHERE id IS NOT NULL
  ON CONFLICT (`id`) DO UPDATE SET `changed_at` = excluded.changed_at;
END;
--> statement-breakpoint
-- A renamed church changes how its parish lists it and how its chapels name their parish; a church
-- moved to another parish changes both parishes' lists.
CREATE TRIGGER `church_change_au` AFTER UPDATE ON `church` BEGIN
  INSERT INTO church_change (`id`, `changed_at`)
  SELECT id, strftime('%Y-%m-%dT%H:%M:%fZ', 'now') FROM (
    SELECT new.id AS id
    UNION SELECT old.id
    UNION SELECT old.parish_id WHERE old.name IS NOT new.name OR old.parish_id IS NOT new.parish_id
    UNION SELECT new.parish_id WHERE old.name IS NOT new.name OR old.parish_id IS NOT new.parish_id
    UNION SELECT id FROM church WHERE parish_id = new.id AND old.name IS NOT new.name
  )
  WHERE id IS NOT NULL
  ON CONFLICT (`id`) DO UPDATE SET `changed_at` = excluded.changed_at;
END;
--> statement-breakpoint
CREATE TRIGGER `church_change_ad` AFTER DELETE ON `church` BEGIN
  INSERT INTO church_change (`id`, `changed_at`)
  SELECT id, strftime('%Y-%m-%dT%H:%M:%fZ', 'now') FROM (
    SELECT old.id AS id UNION SELECT old.parish_id UNION SELECT id FROM church WHERE parish_id = old.id
  )
  WHERE id IS NOT NULL
  ON CONFLICT (`id`) DO UPDATE SET `changed_at` = excluded.changed_at;
END;
--> statement-breakpoint
CREATE TRIGGER `church_change_confirmed` AFTER INSERT ON `verification_event` BEGIN
  INSERT INTO church_change (`id`, `changed_at`) VALUES (new.church_id, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  ON CONFLICT (`id`) DO UPDATE SET `changed_at` = excluded.changed_at;
END;
--> statement-breakpoint
CREATE TRIGGER `church_change_resolved` AFTER INSERT ON `moderation_change` BEGIN
  INSERT INTO church_change (`id`, `changed_at`)
  SELECT json_extract(value, '$.after.id'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now') FROM json_each(new.records)
  WHERE json_extract(value, '$.after.id') IS NOT NULL
  ON CONFLICT (`id`) DO UPDATE SET `changed_at` = excluded.changed_at;
END;
--> statement-breakpoint
CREATE TRIGGER `church_change_undone` AFTER UPDATE OF `undone_at` ON `moderation_change`
WHEN old.undone_at IS NOT new.undone_at
BEGIN
  INSERT INTO church_change (`id`, `changed_at`)
  SELECT json_extract(value, '$.after.id'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now') FROM json_each(new.records)
  WHERE json_extract(value, '$.after.id') IS NOT NULL
  ON CONFLICT (`id`) DO UPDATE SET `changed_at` = excluded.changed_at;
END;
