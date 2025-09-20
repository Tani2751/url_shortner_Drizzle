CREATE TABLE `shortlinks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`shortCode` varchar(40) NOT NULL,
	`url` varchar(255) NOT NULL,
	`createdAt` datetime,
	`visits` int NOT NULL DEFAULT 0,
	CONSTRAINT `shortlinks_id` PRIMARY KEY(`id`),
	CONSTRAINT `shortlinks_shortCode_unique` UNIQUE(`shortCode`)
);
