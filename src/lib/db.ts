import mysql, { Pool, RowDataPacket } from 'mysql2/promise';
import { hashPassword } from './auth';
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_NAV_MENUS,
  DEFAULT_PAGE_SEO_LIST,
  SiteSettingsDTO,
  NavMenuItemDTO,
  PageSeoDTO,
  ConsultationLeadDTO,
} from './types';

declare global {
  // eslint-disable-next-line no-var
  var __temiMysqlPool: Pool | undefined;
  // eslint-disable-next-line no-var
  var __temiMysqlPoolKey: string | undefined;
  // eslint-disable-next-line no-var
  var __temiDbInitPromise: Promise<void> | undefined;
}

export function getMysqlPool(): Pool {
  const rawHost = (process.env.MYSQL_HOST ?? '127.0.0.1').trim();
  // تبدیل localhost به 127.0.0.1 تا در Node.js 18+/20+ به خاطر IPv6 (::1) روی XAMPP/WAMP خطای ECONNREFUSED ندهد
  const host = rawHost === 'localhost' || rawHost === '' ? '127.0.0.1' : rawHost;
  const port = Number(process.env.MYSQL_PORT || 3306);
  const user = (process.env.MYSQL_USER ?? 'root').trim();
  // توجه: استفاده از ?? به جای || تا پسورد خالی (MYSQL_PASSWORD=) روی XAMPP درست خوانده شود!
  const password = process.env.MYSQL_PASSWORD ?? '';
  const database = (process.env.MYSQL_DATABASE ?? 'temi_expo').trim();

  const poolKey = `${user}:${password}@${host}:${port}/${database}`;

  if (!global.__temiMysqlPool || global.__temiMysqlPoolKey !== poolKey) {
    if (global.__temiMysqlPool) {
      global.__temiMysqlPool.end().catch(() => {});
    }
    global.__temiMysqlPoolKey = poolKey;
    global.__temiDbInitPromise = undefined;
    global.__temiMysqlPool = mysql.createPool({
      host,
      port,
      user,
      password,
      database,
      waitForConnections: true,
      connectionLimit: 10,
      charset: 'utf8mb4',
      connectTimeout: 5000,
    });
  }
  return global.__temiMysqlPool;
}

/** ساخت خودکار جداول و داده‌های اولیه در اولین اتصال به MySQL */
export async function ensureDatabaseReady(): Promise<void> {
  if (global.__temiDbInitPromise) {
    return global.__temiDbInitPromise;
  }

  global.__temiDbInitPromise = (async () => {
    const pool = getMysqlPool();

    await pool.query(`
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

    await pool.query(`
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
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await pool.query(`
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

    await pool.query(`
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

    await pool.query(`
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

    // ۱. ایجاد اکانت ادمین اولیه اگر هنوز وجود ندارد
    const [adminRows] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) AS cnt FROM admin_users');
    if (Number(adminRows[0]?.cnt || 0) === 0) {
      const initUser = process.env.ADMIN_INITIAL_USERNAME || 'temi_admin';
      const initPass = process.env.ADMIN_INITIAL_PASSWORD || 'Temi@Admin#2026!';
      const { hash, salt } = hashPassword(initPass);
      await pool.query(
        'INSERT INTO admin_users (username, password_hash, password_salt) VALUES (?, ?, ?)',
        [initUser, hash, salt],
      );
    }

    // ۲. ایجاد تنظیمات پیش‌فرض سایت
    const [settingsRows] = await pool.query<RowDataPacket[]>(
      'SELECT COUNT(*) AS cnt FROM site_settings WHERE id = 1',
    );
    if (Number(settingsRows[0]?.cnt || 0) === 0) {
      const s = DEFAULT_SITE_SETTINGS;
      await pool.query(
        `INSERT INTO site_settings
          (id, brand_name, brand_en, brand_tagline, legal_name, logo_url, favicon_url,
           sales_phone_1, sales_phone_2, office_phone_1, office_phone_2, office_address,
           social_telegram, social_instagram, social_whatsapp, social_linkedin, social_aparat, social_bale)
         VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          s.brandName,
          s.brandEn,
          s.brandTagline,
          s.legalName,
          s.logoUrl,
          s.faviconUrl,
          s.salesPhone1,
          s.salesPhone2,
          s.officePhone1,
          s.officePhone2,
          s.officeAddress,
          s.socialTelegram,
          s.socialInstagram,
          s.socialWhatsapp,
          s.socialLinkedin,
          s.socialAparat,
          s.socialBale,
        ],
      );
    }

    // ۳. ایجاد منوهای اولیه
    const [menuRows] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) AS cnt FROM nav_menus');
    if (Number(menuRows[0]?.cnt || 0) === 0) {
      for (const m of DEFAULT_NAV_MENUS) {
        await pool.query(
          'INSERT INTO nav_menus (label, href, sort_order, is_active, open_in_new_tab) VALUES (?, ?, ?, ?, ?)',
          [m.label, m.href, m.sortOrder, m.isActive ? 1 : 0, m.openInNewTab ? 1 : 0],
        );
      }
    }

    // ۴. ایجاد متاتگ و اسکیماهای اولیه صفحات
    const [seoRows] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) AS cnt FROM page_seo');
    if (Number(seoRows[0]?.cnt || 0) === 0) {
      for (const p of DEFAULT_PAGE_SEO_LIST) {
        await pool.query(
          `INSERT INTO page_seo
            (page_path, page_label, meta_title, meta_description, meta_keywords,
             canonical_url, robots, og_title, og_description, og_image, schema_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            p.pagePath,
            p.pageLabel,
            p.metaTitle,
            p.metaDescription,
            p.metaKeywords,
            p.canonicalUrl,
            p.robots,
            p.ogTitle,
            p.ogDescription,
            p.ogImage,
            p.schemaJson,
          ],
        );
      }
    }
  })().catch((err) => {
    global.__temiDbInitPromise = undefined;
    throw err;
  });

  return global.__temiDbInitPromise;
}

/* ============================================================================
   توابع خواندن امن (با Fallback خودکار اگر MySQL روی سیستم کاربر خاموش باشد)
============================================================================ */

export async function getSiteSettingsSafe(): Promise<SiteSettingsDTO> {
  try {
    await ensureDatabaseReady();
    const pool = getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM site_settings WHERE id = 1 LIMIT 1');
    const r = rows[0];
    if (!r) return DEFAULT_SITE_SETTINGS;
    return {
      brandName: r.brand_name || DEFAULT_SITE_SETTINGS.brandName,
      brandEn: r.brand_en || DEFAULT_SITE_SETTINGS.brandEn,
      brandTagline: r.brand_tagline || DEFAULT_SITE_SETTINGS.brandTagline,
      legalName: r.legal_name || DEFAULT_SITE_SETTINGS.legalName,
      logoUrl: r.logo_url || '',
      faviconUrl: r.favicon_url || '',
      salesPhone1: r.sales_phone_1 || DEFAULT_SITE_SETTINGS.salesPhone1,
      salesPhone2: r.sales_phone_2 || DEFAULT_SITE_SETTINGS.salesPhone2,
      officePhone1: r.office_phone_1 || DEFAULT_SITE_SETTINGS.officePhone1,
      officePhone2: r.office_phone_2 || DEFAULT_SITE_SETTINGS.officePhone2,
      officeAddress: r.office_address || DEFAULT_SITE_SETTINGS.officeAddress,
      socialTelegram: r.social_telegram ?? '',
      socialInstagram: r.social_instagram ?? '',
      socialWhatsapp: r.social_whatsapp ?? '',
      socialLinkedin: r.social_linkedin ?? '',
      socialAparat: r.social_aparat ?? '',
      socialBale: r.social_bale ?? '',
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getActiveMenusSafe(): Promise<NavMenuItemDTO[]> {
  try {
    await ensureDatabaseReady();
    const pool = getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM nav_menus WHERE is_active = 1 ORDER BY sort_order ASC, id ASC',
    );
    return rows.map((r) => ({
      id: Number(r.id),
      label: r.label,
      href: r.href,
      sortOrder: Number(r.sort_order),
      isActive: Boolean(r.is_active),
      openInNewTab: Boolean(r.open_in_new_tab),
    }));
  } catch {
    return DEFAULT_NAV_MENUS.map((m, i) => ({ id: i + 1, ...m }));
  }
}

export async function getPageSeoByPathSafe(pagePath: string): Promise<PageSeoDTO> {
  const normalized = pagePath.startsWith('/') ? pagePath : `/${pagePath}`;
  try {
    await ensureDatabaseReady();
    const pool = getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM page_seo WHERE page_path = ? LIMIT 1',
      [normalized],
    );
    const r = rows[0];
    if (r) {
      return {
        id: Number(r.id),
        pagePath: r.page_path,
        pageLabel: r.page_label,
        metaTitle: r.meta_title,
        metaDescription: r.meta_description,
        metaKeywords: r.meta_keywords || '',
        canonicalUrl: r.canonical_url || '',
        robots: r.robots || 'index, follow',
        ogTitle: r.og_title || r.meta_title,
        ogDescription: r.og_description || r.meta_description,
        ogImage: r.og_image || '/images/hero-dark-booth.jpg',
        schemaJson: r.schema_json || '',
        updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : undefined,
      };
    }
  } catch {
    // Fallback to default
  }

  const fallback =
    DEFAULT_PAGE_SEO_LIST.find((p) => p.pagePath === normalized) || DEFAULT_PAGE_SEO_LIST[0];
  return { id: 1, ...fallback };
}

export function mapLeadRow(r: RowDataPacket): ConsultationLeadDTO {
  return {
    id: Number(r.id),
    fullName: r.full_name,
    companyName: r.company_name || '',
    phone: r.phone,
    exhibitionScope: r.exhibition_scope || '',
    exhibitionName: r.exhibition_name || '',
    boothArea: r.booth_area || '',
    status: r.status || 'new',
    adminNote: r.admin_note || '',
    ipAddress: r.ip_address || '',
    createdAt: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
  };
}
