CREATE TABLE `auth_rate_limits` (
  `key` text PRIMARY KEY NOT NULL,
  `window_start` integer NOT NULL,
  `count` integer NOT NULL,
  `updated_at` integer NOT NULL
);
