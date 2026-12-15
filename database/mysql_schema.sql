-- ============================================================================
-- InteractUp Digital Experience 2.0 — MySQL Workbench Schema
-- Target: MySQL 8.0+ (compatible with MySQL Workbench)
-- Note: The current Next.js API routes in src/app/api/ are wired for Supabase
--       (PostgreSQL). To use MySQL instead, connect a MySQL driver (e.g. mysql2)
--       in your server routes against this schema.
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `interactup_nexus`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `interactup_nexus`;

-- ----------------------------------------------------------------------------
-- 1. General, College Partnership & Corporate Collaboration Enquiries
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `enquiry_type` ENUM('general', 'college', 'corporate') NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(30) NULL,
  `organization_name` VARCHAR(180) NULL,
  `subject` VARCHAR(200) NOT NULL,
  `message` TEXT NOT NULL,
  `metadata` JSON NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_enquiries_type_created` (`enquiry_type`, `created_at`),
  INDEX `idx_enquiries_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. Private Startup & Innovation Lab Idea Submissions
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `startup_ideas` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `founder_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `startup_idea` VARCHAR(200) NOT NULL,
  `problem_solved` TEXT NOT NULL,
  `industry` VARCHAR(120) NOT NULL,
  `skills_required` VARCHAR(500) NOT NULL,
  `collaboration_requirements` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `idx_startup_industry_created` (`industry`, `created_at`),
  INDEX `idx_startup_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. Opportunities Catalog (Optional DB backing for src/data/opportunities.ts)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `opportunities` (
  `id` VARCHAR(100) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `category` ENUM(
    'Competitions',
    'Internships',
    'Live Projects',
    'Workshops',
    'Debates',
    'Networking',
    'Entrepreneurship'
  ) NOT NULL,
  `description` TEXT NOT NULL,
  `eligibility` VARCHAR(255) NOT NULL,
  `deadline` VARCHAR(160) NOT NULL,
  `expires_at` DATETIME NOT NULL,
  `status` ENUM('Open', 'Closing Soon', 'Rolling Cohort', 'Demo Preview') NOT NULL,
  `data_status` ENUM('Verified Pathway', 'Demonstration Sample') NOT NULL,
  `location` VARCHAR(160) NOT NULL,
  `apply_url` VARCHAR(500) NOT NULL,
  `apply_label` VARCHAR(120) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_opportunities_category_expires` (`category`, `expires_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
