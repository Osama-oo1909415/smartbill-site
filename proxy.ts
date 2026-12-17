import { NextRequest, NextResponse } from "next/server";
import { isSiteLanguage, type SiteLanguage } from "./app/locale";

const LOCALE_COOKIE = "NEXT_LOCALE";

function cookieHeaderWithLocale(request: NextRequest, locale: SiteLanguage): string {
  const cookies = request.headers.get("cookie")?.split(/;\s*/).filter((cookie) => cookie && !cookie.startsWith(`${LOCALE_COOKIE}=`)) ?? [];
  cookies.push(`${LOCALE_COOKIE}=${locale}`);
  return cookies.join("; ");
}

function setLocaleCookie(response: NextResponse, locale: SiteLanguage): NextResponse {
  response.cookies.set({ name: LOCALE_COOKIE, value: locale, path: "/", maxAge: 31536000, sameSite: "lax" });
  return response;
}

function cookieLocale(request: NextRequest): SiteLanguage {
  return request.cookies.get(LOCALE_COOKIE)?.value === "en" ? "en" : "ar";
}

function bypass(pathname: string): boolean {
  return pathname === "/og" || pathname.startsWith("/api/") || pathname.startsWith("/admin") || pathname.startsWith("/_") || pathname.includes(".");
}

/**
 * Old or guessed paths that Search Console reported as 404. Each moves
 * permanently to the page that now holds its content, keeping the locale.
 */
const LEGACY_PATHS: Record<string, string> = {
  "/index.html": "/",
  "/home": "/",
  "/privacy": "/privacy-policy",
  "/privacy.html": "/privacy-policy",
  "/policy": "/privacy-policy",
  "/terms-of-use": "/terms",
  "/terms.html": "/terms",
  "/support": "/contact",
  "/help": "/faq",
  "/features": "/#features",
  "/how-it-works": "/#how",
  "/download": "/#waitlist",
  "/app": "/#waitlist",
  "/pricing": "/faq",
  "/account-deletion": "/delete-account",
  "/delete": "/delete-account",
};

function legacyRedirect(request: NextRequest, pathname: string): NextResponse | null {
  const [, first = "", ...rest] = pathname.split("/");
  const prefix = isSiteLanguage(first) ? `/${first}` : "";
  const path = (prefix ? `/${rest.join("/")}` : pathname).replace(/\/+$/, "").toLowerCase() || "/";
  const target = LEGACY_PATHS[path];
  if (!target) return null;
  const [targetPath, hash] = target.split("#");
  const url = request.nextUrl.clone();
  url.pathname = `${prefix}${targetPath === "/" && prefix ? "" : targetPath}` || "/";
  url.hash = hash ? `#${hash}` : "";
  return NextResponse.redirect(url, 308);
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const legacy = legacyRedirect(request, pathname);
  if (legacy) return legacy;
  if (bypass(pathname)) return NextResponse.next();

  const firstSegment = pathname.split("/")[1] ?? "";
  if (isSiteLanguage(firstSegment)) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("cookie", cookieHeaderWithLocale(request, firstSegment));
    return setLocaleCookie(NextResponse.next({ request: { headers: requestHeaders } }), firstSegment);
  }

  const locale = cookieLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return setLocaleCookie(NextResponse.rewrite(url), locale);
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
