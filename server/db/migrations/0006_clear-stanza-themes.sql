UPDATE `poems`
SET `stanza` = NULL
WHERE `stanza` IS NOT NULL
  AND EXISTS (
    SELECT 1
    FROM `poem_themes`
    INNER JOIN `themes` ON `themes`.`id` = `poem_themes`.`theme_id`
    WHERE `poem_themes`.`poem_id` = `poems`.`id`
      AND `themes`.`name` = trim(`poems`.`stanza`)
  );
