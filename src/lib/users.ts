import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

type UserRecord = { salt: string; passwordHash: string };
type UserRegistry = Map<string, UserRecord>;

declare global {
  // eslint-disable-next-line no-var
  var __vendorTrackerUsers: UserRegistry | undefined;
}

const users = globalThis.__vendorTrackerUsers ?? new Map<string, UserRecord>();
globalThis.__vendorTrackerUsers = users;

export function normalizeUsername(username: string) {
  return username.trim().toLowerCase();
}

export function createUser(username: string, password: string) {
  const key = normalizeUsername(username);
  if (users.has(key)) return false;
  const salt = randomBytes(16).toString("hex");
  const passwordHash = scryptSync(password, salt, 64).toString("hex");
  users.set(key, { salt, passwordHash });
  return true;
}

export function verifyUser(username: string, password: string) {
  const record = users.get(normalizeUsername(username));
  if (!record) return false;
  const submitted = scryptSync(password, record.salt, 64);
  const stored = Buffer.from(record.passwordHash, "hex");
  return submitted.length === stored.length && timingSafeEqual(submitted, stored);
}
