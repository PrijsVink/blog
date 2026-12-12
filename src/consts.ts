// Global data, importable from anywhere.

export const SITE_TITLE = 'PrijsVink Blog';
export const SITE_DESCRIPTION =
	'Tips, aanbiedingen en uitleg over supermarktprijzen in Nederland, van PrijsVink.';
export const MAIN_SITE = 'https://prijsvink.xyz/';

/** A path inside the blog, with the /blog base: url('melk/') -> '/blog/melk/'. */
export function url(path = ''): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}/${path.replace(/^\//, '')}`;
}
