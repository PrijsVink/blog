// Global data, importable from anywhere.

export const SITE_TITLE = 'PrijsVink Blog';
export const SITE_DESCRIPTION =
	'Tips, deals and explainers about supermarket prices in the Netherlands, from PrijsVink.';
export const MAIN_SITE = 'https://www.prijsvink.xyz/';

/** A path inside the blog, with the /blog base: url('melk/') -> '/blog/melk/'. */
export function url(path = ''): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return `${base}/${path.replace(/^\//, '')}`;
}
