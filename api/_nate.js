// api/_nate.js  (the leading underscore means Vercel does not turn this file into a URL)
// Shared pieces for "Ask Nailed-It Nate": the bot check and the signed passes it hands out.
//
// Bot check, before the first question: the page asks for a puzzle, the browser has to do a small amount of real
// computing to solve it (about a second), and only then gets a pass. A script that just posts to the address gets
// nothing. It is not a CAPTCHA and a determined bot can still solve it, which is why the daily limits in _guard.js
// are the real spending cap. Everything is signed with USAGE_SECRET, so a pass cannot be made up.
import crypto from "node:crypto";

const BITS = 14; // about 16,000 tries on average
const key = () => process.env.USAGE_SECRET || process.env.SITE_LEAD_SECRET || "";
const sign = (s) => crypto.createHmac("sha256", key()).update(s).digest("base64url").slice(0, 32);
const same = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
export const ready = () => key().length > 10;

export function ipHash(req) {
  const ip = String(req.headers["x-real-ip"] || req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return crypto.createHash("sha256").update(ip + "|" + key()).digest("hex").slice(0, 20);
}

export function newChallenge() {
  const c = crypto.randomBytes(9).toString("base64url") + "." + Date.now();
  return { c: c + "." + sign("ch|" + c), bits: BITS };
}

function zeroBits(buf) {
  let n = 0;
  for (const byte of buf) { if (byte === 0) { n += 8; continue; } n += Math.clz32(byte) - 24; break; }
  return n;
}

// True when the browser solved the puzzle: at least 0.8 s and at most 15 minutes after it was handed out.
export function solved(c, answer) {
  if (typeof c !== "string" || typeof answer !== "string" || c.length > 120 || !/^\d{1,12}$/.test(answer)) return false;
  const parts = c.split(".");
  if (parts.length !== 3 || !same(parts[2], sign("ch|" + parts[0] + "." + parts[1]))) return false;
  const age = Date.now() - Number(parts[1]);
  if (!(age >= 800 && age <= 900000)) return false;
  return zeroBits(crypto.createHash("sha256").update(c + ":" + answer).digest()) >= BITS;
}

// A pass lasts 6 hours. It is not tied to the visitor's address, because phones change address as they move between
// Wi-Fi and cell service; instead each pass carries its own id and gets its own daily question count (see _guard.js).
export function newPass() {
  const body = Date.now() + 21600000 + "." + crypto.randomBytes(8).toString("hex");
  return body + "." + sign("pass|" + body);
}
// Returns the pass's id, or "" when the pass is made up or has run out.
export function passId(k) {
  if (typeof k !== "string" || k.length > 120) return "";
  const parts = k.split(".");
  return parts.length === 3 && same(parts[2], sign("pass|" + parts[0] + "." + parts[1])) && Number(parts[0]) > Date.now() && /^[0-9a-f]{16}$/.test(parts[1]) ? parts[1] : "";
}

// After "Send to our team" saves a lead, the page gets a 30-minute ticket to add that lead's photos, and nothing else.
export function newUploadTicket(leadId) {
  const body = Date.now() + 1800000 + "." + leadId;
  return body + "." + sign("up|" + body);
}
export function uploadTicketOk(ticket, leadId) {
  if (typeof ticket !== "string" || ticket.length > 160) return false;
  const i = ticket.lastIndexOf("."), body = ticket.slice(0, i), parts = body.split(".");
  return i > 0 && same(ticket.slice(i + 1), sign("up|" + body)) && Number(parts[0]) > Date.now() && parts.slice(1).join(".") === leadId;
}
