// api/_guard.js  (the leading underscore means Vercel does not turn this file into a URL)
// Cost protection for every paid lookup on the sites. Before a function spends a RentCast
// request, an AI call or an email, it asks one shared counter whether there is allowance left:
//   - each visitor gets a daily share, so one person or bot cannot use up everyone's
//   - each tool has a daily cap and, where set, a monthly cap, so a bill cannot run away
// The counter lives in the portal database and needs PLANNER_DB_URL, PLANNER_DB_KEY and USAGE_SECRET.
// If the counter cannot be reached the request is allowed, so an outage never breaks the site.
import crypto from "node:crypto";

const ALLOWED_HOSTS = /(^|\.)seancasaccio\.com$|(^|\.)nxt-gencontracting\.com$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/;

// "cost" units: a home value or market lookup is 1; tools that make two RentCast calls pass cost 2.
export const POOLS = {
  rentcast: { day: 60, month: 700, perVisitor: 10 },
  ai: { day: 200, month: null, perVisitor: 30 },
  planner: { day: 120, month: null, perVisitor: 8 },
  lead: { day: 80, month: null, perVisitor: 10 },
  // Ask Nailed-It Nate: 10 questions a visitor a day, 300 for everyone (Sean's limits). "strict" means a question is
  // refused, not allowed, when the counter cannot be reached, so an outage can never turn into open AI spending.
  nate: { day: 300, month: null, perVisitor: 10, strict: true, msg: { 1: "That is today's limit for questions. Tap \"Send to our team\" or call or text (631) 316-7922 and a person will pick it up from here.", 2: "Nate has answered all the questions he can today. Call or text (631) 316-7922 and our team will help you directly." } },
  natelook: { day: 100, month: null, perVisitor: 3, strict: true },
  nateup: { day: 1200, month: null, perVisitor: 60 },
};

const MESSAGES = {
  1: "You have reached today's limit for this tool. Call or text (631) 316-7922 and we will run it for you.",
  2: "This tool has reached its limit for today. Call or text (631) 316-7922 and we will run it for you.",
};

function visitorKey(req, pool) {
  const ip = String(req.headers["x-real-ip"] || req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  if (!ip) return null;
  const h = crypto.createHash("sha256").update(ip + "|" + (process.env.USAGE_SECRET || "")).digest("hex").slice(0, 20);
  return "ip:" + h + ":" + pool;
}

// Returns true when the request was refused and a response has already been sent.
// "passKey" (Ask Nate only) is the id of the visitor's bot-check pass. It gets the same daily share as an address,
// so a phone that keeps changing address is still held to its share.
export async function blocked(req, res, pool, cost = 1, passKey = "") {
  // Other websites may not call these tools from their pages.
  let host = "";
  try { host = new URL(req.headers.origin || req.headers.referer || "").hostname; } catch (e) {}
  if (host && !ALLOWED_HOSTS.test(host)) {
    res.setHeader("Cache-Control", "no-store");
    res.status(403).json({ error: "Not allowed" });
    return true;
  }

  const url = process.env.PLANNER_DB_URL, key = process.env.PLANNER_DB_KEY, secret = process.env.USAGE_SECRET;
  const p = POOLS[pool];
  // A strict pool refuses when the counter is not set up on the live site or cannot be reached.
  const down = () => {
    if (!p || !p.strict || !process.env.VERCEL) return false;
    res.setHeader("Cache-Control", "no-store");
    res.status(503).json({ error: "This is not available right now. Call or text (631) 316-7922 and our team will help you directly." });
    return true;
  };
  if (!url || !key || !secret || !p) return down();
  let code = 0;
  if (passKey && p.perVisitor) {
    try {
      const r = await fetch(url + "/rest/v1/rpc/usage_take", {
        method: "POST",
        headers: { apikey: key, "Content-Type": "application/json" },
        body: JSON.stringify({ p_secret: secret, p_key: pool + ":passes", p_day_limit: 1000000, p_month_limit: null, p_cost: cost, p_ip_key: "ip:pass:" + passKey + ":" + pool, p_ip_limit: p.perVisitor }),
        signal: AbortSignal.timeout(2500),
      });
      if (!r.ok) return down();
      if (Number(await r.json()) === 1) {
        res.setHeader("Cache-Control", "no-store");
        res.status(429).json({ error: (p.msg && p.msg[1]) || MESSAGES[1], limit: 1 });
        return true;
      }
    } catch (e) { return down(); }
  }
  try {
    const r = await fetch(url + "/rest/v1/rpc/usage_take", {
      method: "POST",
      headers: { apikey: key, "Content-Type": "application/json" },
      body: JSON.stringify({
        p_secret: secret, p_key: pool, p_day_limit: p.day, p_month_limit: p.month, p_cost: cost,
        p_ip_key: visitorKey(req, pool), p_ip_limit: p.perVisitor,
      }),
      signal: AbortSignal.timeout(2500),
    });
    if (!r.ok) return down();
    code = Number(await r.json()) || 0;
  } catch (e) { return down(); }
  if (!code) return false;
  res.setHeader("Cache-Control", "no-store");
  res.status(429).json({ error: (p.msg && p.msg[code]) || MESSAGES[code] || MESSAGES[2], limit: code });
  return true;
}
