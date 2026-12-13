INSERT OR IGNORE INTO `themes` (`name`)
SELECT DISTINCT trim(`stanza`) FROM `poems`
WHERE `stanza` IS NOT NULL AND trim(`stanza`) <> '';
--> statement-breakpoint
INSERT OR IGNORE INTO `poem_themes` (`poem_id`, `theme_id`)
SELECT `poems`.`id`, `themes`.`id`
FROM `poems`
INNER JOIN `themes` ON `themes`.`name` = trim(`poems`.`stanza`)
WHERE `poems`.`stanza` IS NOT NULL AND trim(`poems`.`stanza`) <> '';
