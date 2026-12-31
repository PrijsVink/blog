// Languages of the blog. English is the default and keeps the plain URLs
// (/blog/<post>/); Chinese pages live under /blog/zh-hans/ and /blog/zh-hant/.
// The main site (www.prijsvink.xyz) also has Dutch; the blog has no Dutch
// posts, so a visitor who chose Dutch there reads the English blog.
//
// Posts: src/content/blog/<post>.md is English, src/content/blog/zh-hans/<post>.md
// and src/content/blog/zh-hant/<post>.md are the translations (same file name).

import { MAIN_SITE, SITE_DESCRIPTION, SITE_TITLE, url } from './consts';

/** URL segment of a language, as in astro.config.mjs (i18n.locales). */
export type Locale = 'en' | 'zh-hans' | 'zh-hant';
export const LOCALES: Locale[] = ['en', 'zh-hans', 'zh-hant'];
export const DEFAULT_LOCALE: Locale = 'en';

/** BCP 47 tag for <html lang>, hreflang and the site's saved choice (localStorage 'prijsvink.lang.v1'). */
export const LANG_TAG: Record<Locale, string> = { en: 'en', 'zh-hans': 'zh-Hans', 'zh-hant': 'zh-Hant' };
/** Locale for dates. */
export const DATE_LOCALE: Record<Locale, string> = { en: 'en-GB', 'zh-hans': 'zh-CN', 'zh-hant': 'zh-TW' };
/** Open Graph locale. */
export const OG_LOCALE: Record<Locale, string> = { en: 'en_GB', 'zh-hans': 'zh_CN', 'zh-hant': 'zh_TW' };
/** Name of each language in itself, and its short label in the switch. */
export const LANG_NAME: Record<Locale, { name: string; short: string }> = {
	en: { name: 'English', short: 'EN' },
	'zh-hans': { name: '简体中文', short: '简' },
	'zh-hant': { name: '繁體中文', short: '繁' },
};

export const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale);

/** Language of a post from its collection id: 'zh-hans/foo' -> 'zh-hans', 'foo' -> 'en'. */
export function postLocale(id: string): Locale {
	const first = id.split('/')[0];
	return isLocale(first) && first !== DEFAULT_LOCALE ? first : DEFAULT_LOCALE;
}

/** The post's file name without the language folder: 'zh-hans/foo' -> 'foo'. */
export function postSlug(id: string): string {
	return postLocale(id) === DEFAULT_LOCALE ? id : id.slice(id.indexOf('/') + 1);
}

/** Path inside the blog for a language: localePath('zh-hans', 'foo/') -> '/blog/zh-hans/foo/'. */
export function localePath(locale: Locale, path = ''): string {
	const clean = path.replace(/^\//, '');
	return url(locale === DEFAULT_LOCALE ? clean : `${locale}/${clean}`);
}

/** Language of the current page, from Astro.currentLocale. */
export function pageLocale(current: string | undefined): Locale {
	return isLocale(current) ? current : DEFAULT_LOCALE;
}

const site = MAIN_SITE.replace(/\/$/, '');

/** Texts of the blog's own pages (header, footer, menu, index). */
export const TEXT = {
	en: {
		siteTitle: SITE_TITLE,
		siteDescription: SITE_DESCRIPTION,
		blog: 'Blog',
		comparePrices: 'Compare prices',
		privacy: 'Privacy',
		footerNote: 'No cookies, no trackers',
		lastUpdated: 'Last updated on',
		language: 'Language',
		menu: 'Menu',
		closeMenu: 'Close menu',
		mainMenu: 'Main menu',
		noTrackers: 'No trackers',
		menuLinks: {
			compare: 'Compare prices',
			receipt: 'Check your receipt',
			route: 'Shopping route',
			fuel: 'Fuel prices',
			guess: 'Guess the price',
			blog: 'Blog',
			feedback: 'Feedback',
		},
	},
	'zh-hans': {
		siteTitle: 'PrijsVink 博客',
		siteDescription: '来自 PrijsVink 的荷兰超市价格小贴士、促销信息和解读文章。',
		blog: '博客',
		comparePrices: '比较价格',
		privacy: '隐私',
		footerNote: '不使用 Cookie，无追踪器',
		lastUpdated: '最后更新于',
		language: '语言',
		menu: '菜单',
		closeMenu: '关闭菜单',
		mainMenu: '主菜单',
		noTrackers: '无追踪器',
		menuLinks: {
			compare: '比较价格',
			receipt: '核对购物小票',
			route: '购物路线',
			fuel: '油价',
			guess: '猜价格',
			blog: '博客',
			feedback: '意见反馈',
		},
	},
	'zh-hant': {
		siteTitle: 'PrijsVink 部落格',
		siteDescription: '來自 PrijsVink 的荷蘭超市價格小撇步、促銷資訊與解說文章。',
		blog: '部落格',
		comparePrices: '比較價格',
		privacy: '隱私',
		footerNote: '不使用 Cookie，無追蹤器',
		lastUpdated: '最後更新於',
		language: '語言',
		menu: '選單',
		closeMenu: '關閉選單',
		mainMenu: '主選單',
		noTrackers: '無追蹤器',
		menuLinks: {
			compare: '比較價格',
			receipt: '核對購物收據',
			route: '購物路線',
			fuel: '油價',
			guess: '猜價格',
			blog: '部落格',
			feedback: '意見回饋',
		},
	},
} satisfies Record<Locale, unknown>;

/**
 * The side menu of www.prijsvink.xyz. Keep the links in step with
 * SiteMenu.jsx in the PrijsVink/prijsvink.github.io repo.
 */
export function menuLinks(locale: Locale) {
	const t = TEXT[locale].menuLinks;
	return [
		{ href: `${site}/`, icon: '🔍', label: t.compare },
		{ href: `${site}/bon/`, icon: '🧾', label: t.receipt },
		{ href: `${site}/route/`, icon: '🗺️', label: t.route, beta: true },
		{ href: `${site}/tanken/`, icon: '⛽', label: t.fuel, beta: true },
		{ href: `${site}/raad/`, icon: '🎯', label: t.guess },
		{ href: localePath(locale), icon: '📰', label: t.blog, current: true },
		{ href: `${site}/feedback/`, icon: '💬', label: t.feedback },
	];
}
