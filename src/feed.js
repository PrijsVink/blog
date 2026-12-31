import rss from '@astrojs/rss';
import { LANG_TAG, TEXT, localePath } from './i18n';
import { postPath, postsIn } from './posts';

/** The RSS feed of one language (src/pages/rss.xml.js, src/pages/[lang]/rss.xml.js). */
export async function feed(context, locale) {
	const posts = await postsIn(locale);
	return rss({
		title: TEXT[locale].siteTitle,
		description: TEXT[locale].siteDescription,
		site: new URL(localePath(locale), context.site).href,
		customData: `<language>${LANG_TAG[locale]}</language>`,
		items: posts.map((post) => ({
			...post.data,
			link: postPath(post),
		})),
	});
}
