// Shows the NXT-GEN Contracting site at the root of nxt-gencontracting.com.
// vercel.json rewrites cannot do this because a real /index.html (the real estate site) exists,
// and existing files win over rewrites. This runs first, only on the paths below.
// /testimonials is the NXT-GEN reviews page and /flooring is a service page (built by tools/build_service_pages.py);
// vercel.json leaves those paths out of its send-everything-home redirect. A new page needs a line in both files.
export const config = { runtime: "nodejs", matcher: ["/", "/robots.txt", "/sitemap.xml", "/testimonials", "/flooring"] };

const NXT = { "/": "/nxtgen/index.html", "/robots.txt": "/nxtgen/robots.txt", "/sitemap.xml": "/nxtgen/sitemap.xml", "/testimonials": "/nxtgen/testimonials.html", "/flooring": "/nxtgen/flooring.html" };
const pass = () => new Response(null, { headers: { "x-middleware-next": "1" } });

export default function middleware(request) {
  try {
    const url = new URL(request.url);
    const host = (request.headers.get("host") || url.hostname).toLowerCase().replace(/:\d+$/, "");
    const isNxt = host === "nxt-gencontracting.com" || host === "www.nxt-gencontracting.com" || url.searchParams.get("nxhost") === "1";
    const to = isNxt && NXT[url.pathname];
    if (to) return new Response(null, { headers: { "x-middleware-rewrite": new URL(to, url).toString() } });
  } catch (e) {}
  return pass();
}
