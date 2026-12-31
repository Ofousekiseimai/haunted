import { NextResponse, type NextRequest } from "next/server";

import { LOCALE_HEADER } from "@/lib/locale";

/**
 * The address decides the language: /en/… is the English site, everything else
 * is Greek. Both are served by the same routes, so /en/x is rewritten to /x and
 * the language travels in a request header (read by lib/locale-server.ts).
 *
 * It used to be a cookie on one shared address, so a search engine, which has
 * no cookie, never saw a single English page.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const english = pathname === "/en" || pathname.startsWith("/en/");

  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, english ? "en" : "el");

  if (!english) {
    return NextResponse.next({ request: { headers } });
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname.slice(3) || "/";
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  // Pages only: no build assets, and nothing with a file extension.
  matcher: ["/((?!_next/|.*\\.[a-zA-Z0-9]+$).*)"],
};
