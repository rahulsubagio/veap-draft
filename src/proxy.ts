import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const role = req.nextauth.token?.role as string | undefined;
    const path = req.nextUrl.pathname;

    // Intercept root dashboard requests
    if (path === "/dashboard") {
      if (role === "SUPER_ADMIN") {
        return NextResponse.next();
      }
      
      // If operator, redirect to their specific node
      if (role && role.startsWith("OPERATOR_")) {
        // e.g. OPERATOR_GREEN_PYRAMID -> green-pyramid
        const nodeId = role.split("OPERATOR_")[1].toLowerCase().replace(/_/g, '-');
        return NextResponse.redirect(new URL(`/nodes/${nodeId}`, req.url));
      }

      // If guest, they shouldn't access the overview, redirect to public nodes list
      if (role === "GUEST") {
        return NextResponse.redirect(new URL("/nodes", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/nodes/:path+"
  ],
};
