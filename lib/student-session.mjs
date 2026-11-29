import {createHmac, randomBytes, scrypt, timingSafeEqual} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {promisify} from 'node:util';

const derive = promisify(scrypt);
export const sessionCookie = 'act-student-session';
export const sessionLifetime = 60 * 60 * 24 * 7;

export async function hashPassword(password, salt = randomBytes(16).toString('hex')) {
 const digest = await derive(password, salt, 64);
 return salt + ':' + digest.toString('hex');
}

function configuration() {
 const key = process.env.ACT_SESSION_KEY;
 if (!key || key.length < 32) return null;
 try {
  const source = process.env.ACT_STUDENTS_JSON || (!process.env.VERCEL && readFileSync('.students.local.json', 'utf8'));
  const accounts = JSON.parse(source);
  return Array.isArray(accounts) ? {key, accounts} : null;
 } catch {
  return null;
 }
}

function equal(a, b) {
 const left = Buffer.from(a);
 const right = Buffer.from(b);
 return left.length === right.length && timingSafeEqual(left, right);
}

const mac = (key, value) => createHmac('sha256', key).update(value).digest('base64url');
const scopeFor = (key, id) => mac(key, 'student:' + id);

export async function signIn(login, password, now = Date.now()) {
 const config = configuration();
 if (!config) return {unavailable: true};
 const normalized = login.replace(/[\s()-]/g, '');
 const account = config.accounts.find(student => student.login === normalized);
 const salt = account?.passwordHash.split(':')[0] ?? '00000000000000000000000000000000';
 const candidate = await hashPassword(password, salt);
 if (!account || !equal(candidate, account.passwordHash)) return {};
 const scope = scopeFor(config.key, account.id);
 const expires = Math.floor(now / 1000) + sessionLifetime;
 const payload = scope + '.' + expires;
 return {token: payload + '.' + mac(config.key, payload + ':' + account.passwordHash)};
}

export function readSession(token, now = Date.now()) {
 if (!token || !/^[\w-]{43}\.\d{1,12}\.[\w-]{43}$/.test(token)) return null;
 const [scope, expires, signature] = token.split('.');
 if (Number(expires) <= Math.floor(now / 1000)) return null;
 const config = configuration();
 if (!config) return null;
 const account = config.accounts.find(student => scopeFor(config.key, student.id) === scope);
 if (!account || !equal(signature, mac(config.key, scope + '.' + expires + ':' + account.passwordHash))) return null;
 return {scope};
}

export function returnPath(value) {
 return typeof value === 'string' && /^\/(?![\/\\])/.test(value) && !/[\\\r\n]/.test(value) ? value : '/';
}
