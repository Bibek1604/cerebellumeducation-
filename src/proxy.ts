import { NextResponse, type NextRequest } from "next/server";
import { slugExists, type Kind } from "@/cms/known-slugs";

/**
 * 1. Quick gate for the Admin Panel: without a session cookie, send visitors to
 *    the login page. The real check (signature, expiry, account still exists)
 *    happens on every admin page and action on the server.
 * 2. Unknown country, programme and blog addresses get a real 404 status.
 *    The pages call notFound() too, but with Cache Components that runs after
 *    a 200 header has been sent, which search engines report as a "soft 404".
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname === "/admin/login") return NextResponse.next();
    if (!request.cookies.has("cen_admin")) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return NextResponse.next();
  }

  const m = /^\/(destinations|programs|blog)\/([^/]+)\/?$/.exec(pathname);
  if (m) {
    const exists = await slugExists(m[1] as Kind, decodeURIComponent(m[2]!));
    // Rewriting to an address with no route renders the site's not-found page with a 404 status.
    if (exists === false) return NextResponse.rewrite(new URL("/_page-not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/destinations/:slug", "/programs/:slug", "/blog/:slug"],
};
