import { NextRequest, NextResponse } from "next/server";

// Routes that require authentication
const PROTECTED_ROUTES = ["/dashboard", "/mis-cursos", "/lecciones"];
// Routes that require admin label
const ADMIN_ROUTES = ["/admin"];
// Auth routes — redirect away if already logged in
const AUTH_ROUTES = ["/login"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_ROUTES.some((r) => pathname.startsWith(r));
  const isAdmin     = ADMIN_ROUTES.some((r) => pathname.startsWith(r));
  const isAuthRoute = AUTH_ROUTES.some((r) => pathname.startsWith(r));

  // Appwrite sets a session cookie named: a_session_{projectId} or a_session_{projectId}_legacy
  const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "";
  const sessionCookie =
    request.cookies.get(`a_session_${projectId}`) ??
    request.cookies.get(`a_session_${projectId}_legacy`) ??
    // fallback: any cookie starting with a_session_
    [...request.cookies.getAll()].find((c) => c.name.startsWith("a_session_"));

  const isAuthenticated = !!sessionCookie;

  // Not logged in → redirect to login (keep the intended destination)
  if ((isProtected || isAdmin) && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Already logged in trying to access /login → redirect to dashboard
  // (role-based redirect happens after login in the client)
  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
