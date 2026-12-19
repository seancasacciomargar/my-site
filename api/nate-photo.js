// api/nate-photo.js
// Adds one photo to a lead that "Send to our team" in Ask Nate just created. The page sends its photos one at a
// time (up to 12 of the space today and 12 of looks they love), each already shrunk to a JPEG on the visitor's device.
// The photo is passed straight to the portal, which keeps it in private storage; nothing is kept on this site.
// Needs the 30-minute ticket that /api/lead returned for that lead. Needs SITE_LEAD_SECRET in Vercel.

import { blocked } from "./_guard.js";
import { uploadTicketOk } from "./_nate.js";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  res.setHeader("Cache-Control", "no-store");
  const b = req.body || {};
  const lead = typeof b.lead === "string" && UUID.test(b.lead) ? b.lead : "";
  const kind = b.kind === "today" || b.kind === "wish" ? b.kind : "";
  const photo = typeof b.photo === "string" && b.photo.length < 1300000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(b.photo) ? b.photo : "";
  if (!lead || !kind || !photo) return res.status(400).json({ error: "Bad request" });
  if (!process.env.SITE_LEAD_SECRET || !uploadTicketOk(b.up, lead)) return res.status(403).json({ error: "Not allowed" });
  if (await blocked(req, res, "nateup")) return;
  try {
    const r = await fetch("https://portal.nxt-gencontracting.com/api/site/lead-photo", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-site-secret": process.env.SITE_LEAD_SECRET },
      body: JSON.stringify({ lead_id: lead, kind, photo }),
      signal: AbortSignal.timeout(20000),
    });
    return res.status(r.ok ? 200 : r.status === 409 ? 409 : 502).json(r.ok ? { ok: true } : { error: "That photo did not save." });
  } catch (e) {
    return res.status(502).json({ error: "That photo did not save." });
  }
}
