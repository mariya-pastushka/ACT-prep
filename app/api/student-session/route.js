import {NextResponse} from 'next/server';
import {returnPath, sessionCookie, sessionLifetime, signIn} from '../../../lib/student-session.mjs';

function redirect(location) {
 return new NextResponse(null, {status:303, headers:{Location:location, 'Cache-Control':'private, no-store'}});
}

export async function POST(request) {
 const form = await request.formData();
 const secure = request.nextUrl.protocol === 'https:' || process.env.VERCEL === '1';
 const options = {httpOnly: true, secure, sameSite: 'lax', path: '/'};

 if (form.get('action') === 'logout') {
  const response = redirect('/login');
  response.cookies.set(sessionCookie, '', {...options, maxAge:0});
  return response;
 }

 const login = form.get('login');
 const password = form.get('password');
 const next = returnPath(form.get('next'));
 const result = typeof login === 'string' && login.length <= 32 && typeof password === 'string' && password.length <= 128
  ? await signIn(login, password) : {};
 if (!result.token) {
  const params = new URLSearchParams({next, error:result.unavailable ? 'unavailable' : 'invalid'});
  return redirect('/login?' + params);
 }
 const response = redirect(next);
 response.cookies.set(sessionCookie, result.token, {...options, maxAge:sessionLifetime});
 return response;
}
