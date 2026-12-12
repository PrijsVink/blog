// Checks the built site in dist/ (run after `astro build`):
//  1. every internal link and asset (/blog/...) exists in dist/
//  2. nothing is loaded from another server (scripts, styles, images,
//     fonts, iframes): the privacy page promises no third-party requests.
//     Plain links (<a href>) to other sites are fine.
//  3. every page has a <title>, a meta description and lang="en"
//     (the blog is in English for now; change LANG when that changes).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BASE = '/blog/';
const LANG = 'en';
const errors = [];

function htmlFiles(dir) {
	return readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		if (statSync(path).isDirectory()) return htmlFiles(path);
		return name.endsWith('.html') ? [path] : [];
	});
}

function existsInDist(urlPath) {
	const clean = decodeURI(urlPath.split(/[?#]/)[0]);
	if (!clean.startsWith(BASE)) return false;
	const rel = clean.slice(BASE.length);
	const target = join(DIST, rel);
	return existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
}

const pages = htmlFiles(DIST);
if (pages.length === 0) errors.push('no HTML pages in dist/ (run astro build first)');

for (const file of pages) {
	const page = file.slice(DIST.length);
	const html = readFileSync(file, 'utf8');

	for (const [, tag, attr, value] of html.matchAll(/<(\w+)\b[^>]*?\s(href|src)="([^"]*)"/g)) {
		const isAnchor = tag === 'a';
		const isMetaLink = /^https:\/\/www\.prijsvink\.xyz\//.test(value) && tag === 'link'; // canonical, rss
		if (/^(https?:)?\/\//.test(value)) {
			if (!isAnchor && !isMetaLink) errors.push(`${page}: <${tag} ${attr}> loads from another server: ${value}`);
			continue;
		}
		if (value.startsWith('/') && !existsInDist(value)) {
			errors.push(`${page}: broken internal ${attr}: ${value}`);
		}
	}
	for (const [, value] of html.matchAll(/srcset="([^"]*)"/g)) {
		for (const candidate of value.split(',').map((s) => s.trim().split(/\s+/)[0])) {
			if (/^(https?:)?\/\//.test(candidate)) errors.push(`${page}: srcset loads from another server: ${candidate}`);
			else if (candidate.startsWith('/') && !existsInDist(candidate)) errors.push(`${page}: broken srcset: ${candidate}`);
		}
	}
	if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${page}: missing <title>`);
	if (!/<meta name="description" content="[^"]+"/.test(html)) errors.push(`${page}: missing meta description`);
	if (!html.includes(`<html lang="${LANG}"`)) errors.push(`${page}: <html> should have lang="${LANG}"`);
}

if (errors.length) {
	console.error(errors.join('\n'));
	console.error(`\n${errors.length} problem(s) in ${pages.length} page(s)`);
	process.exit(1);
}
console.log(`dist OK: ${pages.length} page(s), all internal links resolve, no third-party assets`);
