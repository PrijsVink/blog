import { feed } from '../feed.js';

// /blog/rss.xml: the English posts (the address from before the translations).
// The Chinese feeds are src/pages/[lang]/rss.xml.js.
export const GET = (context) => feed(context, 'en');
