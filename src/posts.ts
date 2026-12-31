import { type CollectionEntry, getCollection } from 'astro:content';
import { LOCALES, type Locale, localePath, postLocale, postSlug } from './i18n';

export type Post = CollectionEntry<'blog'>;

/** Posts in one language, newest first. */
export async function postsIn(locale: Locale): Promise<Post[]> {
	return (await getCollection('blog'))
		.filter((post) => postLocale(post.id) === locale)
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Path of a post: '/blog/<slug>/' in English, '/blog/zh-hans/<slug>/' in Chinese. */
export const postPath = (post: Post): string => localePath(postLocale(post.id), `${postSlug(post.id)}/`);

/** The same post in every language it exists in (same file name), including itself. */
export function postAlternates(post: Post, all: Post[]): Partial<Record<Locale, string>> {
	const slug = postSlug(post.id);
	const out: Partial<Record<Locale, string>> = {};
	for (const locale of LOCALES) {
		const match = all.find((p) => postLocale(p.id) === locale && postSlug(p.id) === slug);
		if (match) out[locale] = postPath(match);
	}
	return out;
}

/** The blog index in every language. */
export const indexAlternates = (): Record<Locale, string> =>
	Object.fromEntries(LOCALES.map((l) => [l, localePath(l)])) as Record<Locale, string>;
