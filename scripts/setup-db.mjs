/**
 * اسکریپت ساخت خودکار جداول، فیلدها و داده‌های اولیه در دیتابیس MySQL
 * نحوه اجرا در ترمینال:
 *   npm run db:setup
 */
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import mysql from 'mysql2/promise';

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

async function main() {
  const rootDir = process.cwd();
  loadEnvFile(path.join(rootDir, '.env.local'));
  loadEnvFile(path.join(rootDir, '.env'));

  const rawHost = (process.env.MYSQL_HOST ?? '127.0.0.1').trim();
  const host = rawHost === 'localhost' || rawHost === '' ? '127.0.0.1' : rawHost;
  const port = Number(process.env.MYSQL_PORT || 3306);
  const user = (process.env.MYSQL_USER ?? 'root').trim();
  const password = process.env.MYSQL_PASSWORD ?? '';
  const database = (process.env.MYSQL_DATABASE ?? 'temi_expo').trim();

  console.log(`\n🔌 در حال اتصال به MySQL (${user}@${host}:${port}/${database})...`);

  const conn = await mysql.createConnection({
    host,
    port,
    user,
    password,
    database,
    charset: 'utf8mb4',
  });

  console.log('✅ اتصال برقرار شد. در حال ساخت ۵ جدول و فیلدهای دیتابیس...');

  // ۱. جدول مدیران
  await conn.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      password_salt VARCHAR(128) NOT NULL,
      failed_attempts INT UNSIGNED NOT NULL DEFAULT 0,
      locked_until DATETIME NULL DEFAULT NULL,
      last_login_at DATETIME NULL DEFAULT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // ۲. جدول تنظیمات سایت
  await conn.query(`
    CREATE TABLE IF NOT EXISTS site_settings (
      id TINYINT UNSIGNED PRIMARY KEY DEFAULT 1,
      brand_name VARCHAR(150) NOT NULL DEFAULT 'تمی اکسپو',
      brand_en VARCHAR(100) NOT NULL DEFAULT 'TEMI EXPO',
      brand_tagline VARCHAR(255) NOT NULL DEFAULT 'طراحی، ساخت و اجرای غرفه‌های نمایشگاهی · ۱۵ سال تجربه',
      legal_name VARCHAR(200) NOT NULL DEFAULT 'ترسیم گران معماری یکتا',
      logo_url MEDIUMTEXT NULL,
      favicon_url MEDIUMTEXT NULL,
      sales_phone_1 VARCHAR(40) NOT NULL DEFAULT '09124792180',
      sales_phone_2 VARCHAR(40) NOT NULL DEFAULT '09011303540',
      office_phone_1 VARCHAR(40) NOT NULL DEFAULT '02144483904',
      office_phone_2 VARCHAR(40) NOT NULL DEFAULT '02144487954',
      office_address TEXT NOT NULL,
      social_telegram VARCHAR(500) NOT NULL DEFAULT '',
      social_instagram VARCHAR(500) NOT NULL DEFAULT '',
      social_whatsapp VARCHAR(500) NOT NULL DEFAULT '',
      social_linkedin VARCHAR(500) NOT NULL DEFAULT '',
      social_aparat VARCHAR(500) NOT NULL DEFAULT '',
      social_bale VARCHAR(500) NOT NULL DEFAULT '',
      about_backdrop_url MEDIUMTEXT NULL,
      about_inner_images LONGTEXT NULL,
      about_outer_images LONGTEXT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  const [settingCols] = await conn.query('SHOW COLUMNS FROM site_settings');
  const colNames = new Set(settingCols.map((c) => String(c.Field)));
  if (!colNames.has('about_backdrop_url')) {
    await conn.query('ALTER TABLE site_settings ADD COLUMN about_backdrop_url MEDIUMTEXT NULL');
  }
  if (!colNames.has('about_inner_images')) {
    await conn.query('ALTER TABLE site_settings ADD COLUMN about_inner_images LONGTEXT NULL');
  }
  if (!colNames.has('about_outer_images')) {
    await conn.query('ALTER TABLE site_settings ADD COLUMN about_outer_images LONGTEXT NULL');
  }

  // ۳. جدول منوها
  await conn.query(`
    CREATE TABLE IF NOT EXISTS nav_menus (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      label VARCHAR(120) NOT NULL,
      href VARCHAR(500) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      open_in_new_tab TINYINT(1) NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // ۴. جدول متاتگ‌ها و اسکیماهای صفحات
  await conn.query(`
    CREATE TABLE IF NOT EXISTS page_seo (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      page_path VARCHAR(255) NOT NULL UNIQUE,
      page_label VARCHAR(150) NOT NULL,
      meta_title VARCHAR(255) NOT NULL,
      meta_description TEXT NOT NULL,
      meta_keywords TEXT NULL,
      canonical_url VARCHAR(500) NULL,
      robots VARCHAR(120) NOT NULL DEFAULT 'index, follow',
      og_title VARCHAR(255) NULL,
      og_description TEXT NULL,
      og_image MEDIUMTEXT NULL,
      schema_json LONGTEXT NULL,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // ۵. جدول درخواست‌های فرم مشاوره و استعلام هزینه غرفه‌سازی
  await conn.query(`
    CREATE TABLE IF NOT EXISTS consultation_leads (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      company_name VARCHAR(180) NULL,
      phone VARCHAR(50) NOT NULL,
      exhibition_scope VARCHAR(200) NULL,
      exhibition_name VARCHAR(200) NULL,
      booth_area VARCHAR(80) NULL,
      status ENUM('new', 'contacted', 'quoted', 'archived') NOT NULL DEFAULT 'new',
      admin_note TEXT NULL,
      ip_address VARCHAR(64) NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // ۶. جدول نمونه پروژه‌های غرفه‌سازی
  await conn.query(`
    CREATE TABLE IF NOT EXISTS portfolio_projects (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(220) NOT NULL UNIQUE,
      title VARCHAR(255) NOT NULL,
      client_brand VARCHAR(200) NOT NULL,
      exhibition_name VARCHAR(255) NOT NULL,
      booth_type VARCHAR(120) NOT NULL DEFAULT 'غرفه اختصاصی',
      location_scope ENUM('iran', 'international') NOT NULL DEFAULT 'iran',
      city VARCHAR(120) NOT NULL,
      booth_area VARCHAR(80) NOT NULL,
      services_provided LONGTEXT NULL,
      description LONGTEXT NOT NULL,
      featured_image MEDIUMTEXT NOT NULL,
      gallery_images LONGTEXT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // ساخت اکانت مدیر در صورت خالی بودن
  const [admins] = await conn.query('SELECT COUNT(*) AS cnt FROM admin_users');
  if (Number(admins[0]?.cnt || 0) === 0) {
    const initUser = process.env.ADMIN_INITIAL_USERNAME || 'temi_admin';
    const initPass = process.env.ADMIN_INITIAL_PASSWORD || 'Temi@Admin#2026!';
    const salt = crypto.randomBytes(24).toString('hex');
    const hash = crypto.scryptSync(initPass, salt, 64).toString('hex');
    await conn.query(
      'INSERT INTO admin_users (username, password_hash, password_salt) VALUES (?, ?, ?)',
      [initUser, hash, salt],
    );
    console.log(`👤 کاربر مدیر اولیه (${initUser}) با هش امن scrypt ساخته شد.`);
  }

  // ساخت تنظیمات اولیه سایت در صورت خالی بودن
  const [settings] = await conn.query('SELECT COUNT(*) AS cnt FROM site_settings WHERE id = 1');
  if (Number(settings[0]?.cnt || 0) === 0) {
    await conn.query(
      `INSERT INTO site_settings
        (id, brand_name, brand_en, brand_tagline, legal_name, logo_url, favicon_url,
         sales_phone_1, sales_phone_2, office_phone_1, office_phone_2, office_address,
         social_telegram, social_instagram, social_whatsapp, social_linkedin, social_aparat, social_bale)
       VALUES (1, 'تمی اکسپو', 'TEMI EXPO', 'طراحی، ساخت و اجرای غرفه‌های نمایشگاهی · ۱۵ سال تجربه',
         'ترسیم گران معماری یکتا', '', '',
         '09124792180', '09011303540', '02144483904', '02144487954',
         'تهران، میدان پونک، بعد از چهارراه به سمت شمال، اولین کوچه رمضانی، پلاک ۲۶، واحد ۵',
         'https://t.me/temiexpo', 'https://instagram.com/temiexpo', 'https://wa.me/989124792180',
         'https://linkedin.com/company/temiexpo', 'https://aparat.com/temiexpo', 'https://ble.ir/temiexpo')`,
    );
    console.log('⚙️ تنظیمات اولیه سایت، تلفن‌ها و شبکه‌های اجتماعی ثبت شد.');
  }

  // ساخت منوهای اولیه در صورت خالی بودن
  const [menus] = await conn.query('SELECT COUNT(*) AS cnt FROM nav_menus');
  if (Number(menus[0]?.cnt || 0) === 0) {
    const defaultMenus = [
      ['معرفی تمی اکسپو', '#about', 1],
      ['خدمات', '#services', 2],
      ['چرا تمی اکسپو', '#why-temi', 3],
      ['ایران و بین‌الملل', '#iran-coverage', 4],
      ['پروژه‌ها', '#projects', 5],
      ['رضایت‌نامه‌ها', '#testimonials', 6],
      ['سؤالات متداول', '#faq', 7],
    ];
    for (const [label, href, sortOrder] of defaultMenus) {
      await conn.query(
        'INSERT INTO nav_menus (label, href, sort_order, is_active, open_in_new_tab) VALUES (?, ?, ?, 1, 0)',
        [label, href, sortOrder],
      );
    }
    console.log('📋 منوهای پیش‌فرض هدر سایت ثبت شدند.');
  }

  console.log('\n🎉 تمام ۶ جدول (`admin_users`, `site_settings`, `nav_menus`, `page_seo`, `consultation_leads`, `portfolio_projects`) و فیلدهایشان ساخته شدند!\n');
  await conn.end();
}

main().catch((err) => {
  console.error('\n❌ خطا در ساخت جداول دیتابیس:', err.message);
  console.error('لطفاً مشخصات MYSQL_HOST, MYSQL_PORT, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE را در فایل .env.local بررسی کنید.\n');
  process.exit(1);
});
