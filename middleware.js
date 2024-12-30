// import { NextResponse } from "next/server";
// import { useRouter } from "next/navigation";
// import { getSession } from "next-auth/react";

// export function middleware(req) {
//     const url = req.nextUrl.clone();

//     // Get token from cookies (or authorization header if applicable)
//     const token = req.cookies.get("next-auth.session-token") || req.cookies.get("__Secure-next-auth.session-token");
//     console.log("Token");
//     console.log(token);

//     // getSession({ req }).then((session) => {
//     //     console.log("Session");
//     //     console.log(session);
//     // });

//     // Redirect to login if token doesn't exist
//     if (!token) {
//         return NextResponse.json({ message: "Unauthorized: No token provided" }, { status: 401 });
//     }

//     try {
//         // Decode the token (use a library like `jsonwebtoken` for actual implementation)
//         const decodedToken = JSON.parse(atob(token.split(".")[1]));
//         const userRole = decodedToken.role;

//         // Check if user role is admin
//         if (userRole !== "admin") {
//             return NextResponse.json({ message: "Forbidden: Insufficient role" }, { status: 403 });
//         }
//     } catch (error) {
//         return NextResponse.json({ message: "Invalid token" }, { status: 400 });
//     }

//     return NextResponse.next(); // Allow request to proceed
// }

// // Apply middleware only to API routes under `/api/admin`
// export const config = {
//     matcher: ["/admin/:path*"], // Matches all routes starting with `/api/admin`
// };
