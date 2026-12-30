-- اسکریپت کامل دیتابیس MySQL وب‌سایت تمی اکسپو (TEMI EXPO)
-- توجه: هنگام اجرای برنامه Next.js، جداول و داده‌های اولیه به صورت خودکار نیز ساخته می‌شوند.

CREATE DATABASE IF NOT EXISTS `temi_expo`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `temi_expo`;

-- ۱. جدول مدیران پنل ادمین (ذخیره پسورد با هش امن scrypt + salt)
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `password_salt` VARCHAR(128) NOT NULL,
  `failed_attempts` INT UNSIGNED NOT NULL DEFAULT 0,
  `locked_until` DATETIME NULL DEFAULT NULL,
  `last_login_at` DATETIME NULL DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ۲. جدول تنظیمات سراسری سایت (لوگو، فاوآیکون، آدرس، تلفن‌ها و ۶ شبکه اجتماعی)
CREATE TABLE IF NOT EXISTS `site_settings` (
  `id` TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
  `brand_name` VARCHAR(150) NOT NULL DEFAULT 'تمی اکسپو',
  `brand_en` VARCHAR(100) NOT NULL DEFAULT 'TEMI EXPO',
  `brand_tagline` VARCHAR(255) NOT NULL DEFAULT 'طراحی، ساخت و اجرای غرفه‌های نمایشگاهی · ۱۵ سال تجربه',
  `legal_name` VARCHAR(200) NOT NULL DEFAULT 'ترسیم گران معماری یکتا',
  `logo_url` MEDIUMTEXT NULL,
  `favicon_url` MEDIUMTEXT NULL,
  `sales_phone_1` VARCHAR(40) NOT NULL DEFAULT '09124792180',
  `sales_phone_2` VARCHAR(40) NOT NULL DEFAULT '09011303540',
  `office_phone_1` VARCHAR(40) NOT NULL DEFAULT '02144483904',
  `office_phone_2` VARCHAR(40) NOT NULL DEFAULT '02144487954',
  `office_address` TEXT NOT NULL,
  `social_telegram` VARCHAR(500) NOT NULL DEFAULT '',
  `social_instagram` VARCHAR(500) NOT NULL DEFAULT '',
  `social_whatsapp` VARCHAR(500) NOT NULL DEFAULT '',
  `social_linkedin` VARCHAR(500) NOT NULL DEFAULT '',
  `social_aparat` VARCHAR(500) NOT NULL DEFAULT '',
  `social_bale` VARCHAR(500) NOT NULL DEFAULT '',
  `about_backdrop_url` MEDIUMTEXT NULL,
  `about_inner_images` LONGTEXT NULL,
  `about_outer_images` LONGTEXT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ۳. جدول مدیریت منوهای سایت (قابلیت تعریف منوی جدید، جابه‌جایی ترتیب و فعال/غیرفعال‌سازی)
CREATE TABLE IF NOT EXISTS `nav_menus` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `label` VARCHAR(120) NOT NULL,
  `href` VARCHAR(500) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `open_in_new_tab` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ۴. جدول مدیریت سئو، متاتگ‌ها و اسکیماهای JSON-LD برای همه صفحات
CREATE TABLE IF NOT EXISTS `page_seo` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `page_path` VARCHAR(255) NOT NULL UNIQUE,
  `page_label` VARCHAR(150) NOT NULL,
  `meta_title` VARCHAR(255) NOT NULL,
  `meta_description` TEXT NOT NULL,
  `meta_keywords` TEXT NULL,
  `canonical_url` VARCHAR(500) NULL,
  `robots` VARCHAR(120) NOT NULL DEFAULT 'index, follow',
  `og_title` VARCHAR(255) NULL,
  `og_description` TEXT NULL,
  `og_image` MEDIUMTEXT NULL,
  `schema_json` LONGTEXT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ۵. جدول درخواست‌های فرم دریافت مشاوره و استعلام هزینه غرفه‌سازی
CREATE TABLE IF NOT EXISTS `consultation_leads` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `full_name` VARCHAR(150) NOT NULL,
  `company_name` VARCHAR(180) NULL,
  `phone` VARCHAR(50) NOT NULL,
  `exhibition_scope` VARCHAR(200) NULL,
  `exhibition_name` VARCHAR(200) NULL,
  `booth_area` VARCHAR(80) NULL,
  `status` ENUM('new', 'contacted', 'quoted', 'archived') NOT NULL DEFAULT 'new',
  `admin_note` TEXT NULL,
  `ip_address` VARCHAR(64) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ۶. جدول نمونه پروژه‌های غرفه‌سازی (پورتفولیو تمی اکسپو)
CREATE TABLE IF NOT EXISTS `portfolio_projects` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(220) NOT NULL UNIQUE,
  `title` VARCHAR(255) NOT NULL,
  `client_brand` VARCHAR(200) NOT NULL,
  `exhibition_name` VARCHAR(255) NOT NULL,
  `booth_type` VARCHAR(120) NOT NULL DEFAULT 'غرفه اختصاصی',
  `location_scope` ENUM('iran', 'international') NOT NULL DEFAULT 'iran',
  `city` VARCHAR(120) NOT NULL,
  `booth_area` VARCHAR(80) NOT NULL,
  `services_provided` LONGTEXT NULL,
  `description` LONGTEXT NOT NULL,
  `featured_image` MEDIUMTEXT NOT NULL,
  `gallery_images` LONGTEXT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
