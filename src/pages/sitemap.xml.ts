import type { APIRoute } from 'astro';

// The old Squarespace site served /sitemap.xml and Google still remembers it.
// Point it at the current sitemap index.
export const prerender = false;
export const GET: APIRoute = ({ redirect }) => redirect('/sitemap-index.xml', 301);
