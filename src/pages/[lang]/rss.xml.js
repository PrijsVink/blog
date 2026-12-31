import { DEFAULT_LOCALE, LOCALES } from '../../i18n';
import { feed } from '../../feed.js';

// /blog/zh-hans/rss.xml and /blog/zh-hant/rss.xml. English is /blog/rss.xml.
export function getStaticPaths() {
	return LOCALES.filter((l) => l !== DEFAULT_LOCALE).map((lang) => ({ params: { lang } }));
}

export const GET = (context) => feed(context, context.params.lang);
