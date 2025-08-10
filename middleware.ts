import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Açıq (public) yolları müəyyənləşdir
const isPublicRoute = createRouteMatcher([
  "/",            // ana səhifə
  "/sign-in(.*)", // giriş səhifəsi
  "/sign-up(.*)", // qeydiyyat səhifəsi
]);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) {
    return NextResponse.next();
  }

  const session = await auth(); // await lazımdır!

  if (!session.userId) {
    // istifadəçi daxil olmayıbsa yönləndir
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  return NextResponse.next(); // daxil olubsa davam elə
});

export const config = {
  matcher: [
    "/((?!.*\\..+|_next).*)", // statik faylları və _next-i çıx
    "/(api|trpc)(.*)",
  ],
};
