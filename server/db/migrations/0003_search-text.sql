ALTER TABLE `poems` ADD `search_title` text DEFAULT '' NOT NULL;
--> statement-breakpoint
ALTER TABLE `poems` ADD `search_text` text DEFAULT '' NOT NULL;
--> statement-breakpoint
UPDATE `poems` SET `search_title` = lower(coalesce(`title`, ''));
--> statement-breakpoint
UPDATE `poems` SET `search_text` = lower(coalesce(`title`, '') || char(10) || coalesce(`body`, '') || char(10) || coalesce(`excerpt`, '') || char(10) || coalesce(`collection`, '') || char(10) || coalesce(`stanza`, ''));
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'à', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'à', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'á', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'á', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'â', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'â', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ä', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ä', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ã', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ã', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'å', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'å', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'À', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'À', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Á', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Á', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Â', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Â', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ä', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ä', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ã', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ã', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Å', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Å', 'a');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ç', 'c');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ç', 'c');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ç', 'c');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ç', 'c');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'é', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'é', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'è', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'è', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ê', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ê', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ë', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ë', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'É', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'É', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'È', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'È', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ê', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ê', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ë', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ë', 'e');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ì', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ì', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'í', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'í', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'î', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'î', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ï', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ï', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ì', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ì', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Í', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Í', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Î', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Î', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ï', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ï', 'i');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ñ', 'n');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ñ', 'n');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ñ', 'n');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ñ', 'n');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ò', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ò', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ó', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ó', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ô', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ô', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ö', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ö', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'õ', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'õ', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ò', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ò', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ó', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ó', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ô', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ô', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ö', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ö', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Õ', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Õ', 'o');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ù', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ù', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ú', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ú', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'û', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'û', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ü', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ü', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ù', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ù', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ú', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ú', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Û', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Û', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ü', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ü', 'u');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ý', 'y');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ý', 'y');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'ÿ', 'y');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'ÿ', 'y');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ý', 'y');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ý', 'y');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Ÿ', 'y');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Ÿ', 'y');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'œ', 'oe');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'œ', 'oe');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Œ', 'oe');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Œ', 'oe');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'æ', 'ae');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'æ', 'ae');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, 'Æ', 'ae');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, 'Æ', 'ae');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, '’', '''');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, '’', '''');
--> statement-breakpoint
UPDATE `poems` SET `search_title` = replace(`search_title`, '‘', '''');
--> statement-breakpoint
UPDATE `poems` SET `search_text` = replace(`search_text`, '‘', '''');
