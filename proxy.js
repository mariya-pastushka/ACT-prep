import {NextResponse} from 'next/server';
import {readSession, sessionCookie} from './lib/student-session.mjs';

export function proxy(request) {
 if (readSession(request.cookies.get(sessionCookie)?.value)) return NextResponse.next();
 const url = new URL('/login', request.url);
 url.searchParams.set('next', request.nextUrl.pathname + request.nextUrl.search);
 const response = NextResponse.redirect(url);
 response.headers.set('Cache-Control', 'private, no-store');
 return response;
}

export const config = {
 matcher: ['/', '/lessons/:path*', '/sat/:path*', '/nish/:path*', '/toefl/:path*'],
};
