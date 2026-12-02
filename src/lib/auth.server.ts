// Email + password sign-in backed by PostgreSQL, with an httpOnly session cookie.
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { deleteCookie, getCookie, setCookie } from "@tanstack/react-start/server";
import { sql } from "./db.server";
import type { SessionUser } from "./types";

function scryptAsync(password: string, salt: Buffer, keylen: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keylen, (error, key) => {
      if (error === null) {
        resolve(key);
      } else {
        reject(error);
      }
    });
  });
}

const COOKIE = "luvana_session";
const SESSION_DAYS = 30;

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scryptAsync(password, salt, 64);
  return `scrypt$${salt.toString("hex")}$${key.toString("hex")}`;
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [scheme, saltHex, keyHex] = stored.split("$");
  if (scheme !== "scrypt" || saltHex === undefined || keyHex === undefined) {
    return false;
  }
  const expected = Buffer.from(keyHex, "hex");
  const actual = await scryptAsync(password, Buffer.from(saltHex, "hex"), expected.length);
  return timingSafeEqual(actual, expected);
}

const hashToken = (token: string): string => createHash("sha256").update(token).digest("hex");

async function startSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql`insert into sessions (token_hash, user_id, expires_at)
            values (${hashToken(token)}, ${userId}, ${expires})`;
  setCookie(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env["NODE_ENV"] === "production",
    path: "/",
    expires,
  });
}

export async function signUp(email: string, password: string): Promise<void> {
  const normalized = email.trim().toLowerCase();
  const [existing] = await sql`select 1 from users where email = ${normalized}`;
  if (existing !== undefined) {
    throw new Error("An account with this email already exists. Please sign in.");
  }
  const [user] = await sql<Array<{ id: string }>>`
    insert into users (email, password_hash)
    values (${normalized}, ${await hashPassword(password)})
    returning id`;
  if (user === undefined) {
    throw new Error("Could not create the account.");
  }
  await startSession(user.id);
}

export async function signIn(email: string, password: string): Promise<void> {
  const [user] = await sql<Array<{ id: string; password_hash: string }>>`
    select id, password_hash from users where email = ${email.trim().toLowerCase()}`;
  if (user === undefined || !(await verifyPassword(password, user.password_hash))) {
    throw new Error("Incorrect email or password.");
  }
  await startSession(user.id);
}

export async function signOut(): Promise<void> {
  const token = getCookie(COOKIE);
  if (token !== undefined) {
    await sql`delete from sessions where token_hash = ${hashToken(token)}`;
  }
  deleteCookie(COOKIE, { path: "/" });
}

export async function currentUser(): Promise<SessionUser | null> {
  const token = getCookie(COOKIE);
  if (token === undefined || token === "") {
    return null;
  }
  const [row] = await sql<Array<{ id: string; email: string; is_admin: boolean }>>`
    select u.id, u.email,
           exists(select 1 from user_roles r where r.user_id = u.id and r.role = 'admin') as is_admin
    from sessions s join users u on u.id = s.user_id
    where s.token_hash = ${hashToken(token)} and s.expires_at > now()`;
  return row === undefined ? null : { id: row.id, email: row.email, isAdmin: row.is_admin };
}
