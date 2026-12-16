import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
   const { pathname } = request.nextUrl;
   const accessAdminToken = request.cookies.get("accessToken")?.value;
   const accessUserToken = request.cookies.get("accessUserToken")?.value;

   /*-------------------[ user account ]-----------------*/
   if (pathname.startsWith("/account/auth")) {
      return NextResponse.next();
   }
   if (pathname.startsWith("/account") && !accessUserToken) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
   }
   /*-------------------[ admin ]-----------------*/
   if (pathname.startsWith("/admin/auth")) {
      return NextResponse.next();
   }
   if (pathname.startsWith("/admin") && !accessAdminToken) {
      return NextResponse.redirect(new URL("/admin/auth/login", request.url));
   }
   return NextResponse.next();
}

export const config = {
   matcher: ["/admin/:path*", "/account/:path*"],
};
