CREATE TABLE `page_views` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`ip` text NOT NULL,
	`path` text DEFAULT '/' NOT NULL,
	`user_agent` text,
	`country` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
