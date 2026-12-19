// api/lead.js
// Website contact form. Emails each new lead to Sean through Resend.
// Real estate leads go to his Margar email, construction leads to his Gmail.
// Needs RESEND_API_KEY in Vercel (send-only key for nxt-gencontracting.com).

import { blocked } from "./_guard.js";
import { newUploadTicket } from "./_nate.js";

const TO_REAL_ESTATE = "seancasaccio@margarrealty.com";
const TO_CONSTRUCTION = "seancasaccio@gmail.com";
const FROM = "Website Leads <leads@nxt-gencontracting.com>";

const TYPES = {
  selling: { label: "Selling a home", group: "Real Estate" },
  buying: { label: "Buying a home", group: "Real Estate" },
  investing: { label: "Investing", group: "Real Estate" },
  construction: { label: "Renovation / construction", group: "Construction" },
  other: { label: "Something else", group: "Real Estate" },
};

const clean = (v, max = 500) => (v == null ? "" : String(v)).replace(/[<>]/g, "").trim().slice(0, max);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

// Returns the new lead's id in the portal, or "" if it could not be filed.
async function fileInPortal(lead) {
  try {
    const r = await fetch("https://portal.nxt-gencontracting.com/api/site/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-site-secret": process.env.SITE_LEAD_SECRET },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    const d = r.ok ? await r.json() : {};
    return typeof d.id === "string" ? d.id : "";
  } catch (e) { return ""; }
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const b = req.body || {};

  // Spam traps: hidden field filled in, or form sent faster than a person can type.
  if (b.website || (Number(b.t) && Number(b.t) < 2500)) return res.status(200).json({ ok: true });

  // Stops a flood of form posts from filling the inbox or using up the email allowance.
  if (await blocked(req, res, "lead")) return;

  const name = clean(b.name, 120);
  const phone = clean(b.phone, 40);
  const email = clean(b.email, 160);
  const address = clean(b.address, 200);
  const message = clean(b.message, 2000);
  const source = clean(b.source, 200);
  const page = clean(b.page, 60);
  const type = TYPES[b.type] ? b.type : "other";
  // Which site sent it, and up to 5 optional photos from the NXT-GEN project planner.
  const site = b.site === "nxtgen" ? "the NXT-GEN site" : "seancasaccio.com";
  // "photos" is the list; an older copy of the page sends one as "photo". The portal takes under 4 MB in all.
  const photos = (Array.isArray(b.photos) ? b.photos : [b.photo]).filter((p) => typeof p === "string" && p.length < 2800000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p)).slice(0, 5);
  while (photos.length > 1 && photos.reduce((n, p) => n + p.length, 0) > 3600000) photos.pop();

  // "Send to our team" in Ask Nate: name, cell, email and town are all asked for, plus how they want to be reached.
  const nate = b.nate === true && b.site === "nxtgen";
  const town = clean(b.town, 80);
  const prefer = { text: "Text", call: "Call", live: "Live view of their space" }[b.prefer] || "";
  if (nate && (!phone || phone.replace(/\D/g, "").length < 10)) return res.status(400).json({ error: "Please add your cell number." });
  if (nate && !email) return res.status(400).json({ error: "Please add your email." });
  if (nate && !town) return res.status(400).json({ error: "Please add your town." });

  if (!name) return res.status(400).json({ error: "Please add your name." });
  if (!phone && !email) return res.status(400).json({ error: "Please add a phone number or email so Sean can reach you." });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "That email doesn't look right." });

  const t = TYPES[type];
  const to = t.group === "Construction" ? TO_CONSTRUCTION : TO_REAL_ESTATE;
  const rows = [
    ["Name", name], ["Phone", phone], ["Email", email], ["Town", nate ? town : ""], ["Best way to reach them", nate ? prefer : ""], ["Property address", address],
    ["Looking for", t.label], ["Message", message], ["Came from", source || "direct"], ["Page", page],
  ].filter(([, v]) => v);

  const smsOk = b.sms_ok === true && !!phone;
  if (smsOk) rows.push(nate ? ["Texts and emails", "They ticked the box: OK to text and email about their project"] : ["Texts", "They ticked the box: OK to text about their project"]);
  else if (nate) rows.push(["Texts and emails", "They did NOT tick the consent box"]);
  const portalPlan = b.site === "nxtgen" && b.plan && typeof b.plan === "object" && !!process.env.SITE_LEAD_SECRET;
  const portalNate = nate && !!process.env.SITE_LEAD_SECRET;
  const photoCount = nate ? Math.max(0, Math.min(24, Number(b.photo_count) || 0)) : 0;
  if (photoCount) rows.push(["Photos", `${photoCount} in all (their space today and looks they love). ${photos.length < photoCount ? `${photos.length} attached here; all of them are in the portal.` : "Attached here and in the portal."}`]);
  if (portalPlan) rows.push(["Portal", "Review this plan and give them portal access: https://portal.nxt-gencontracting.com/my-side/leads"]);
  if (portalNate) rows.push(["Portal", "From Ask Nate. Review it and give them portal access: https://portal.nxt-gencontracting.com/my-side/leads"]);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111">` +
    `<h2 style="margin:0 0 12px">New ${t.group.toLowerCase()} lead from ${site}</h2>` +
    `<table cellpadding="6" style="border-collapse:collapse">` +
    rows.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${k}</td><td><b>${esc(v).replace(/\n/g, "<br>")}</b></td></tr>`).join("") +
    `</table>` +
    (phone ? `<p style="margin-top:16px"><a href="tel:${esc(phone)}">Call ${esc(name)}</a> &middot; <a href="sms:${esc(phone)}">Text ${esc(name)}</a></p>` : "") +
    `</div>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [to],
        reply_to: email || undefined,
        subject: `[${t.group}] New lead: ${name} (${t.label})`,
        text,
        html: photos.length ? html.replace(/<\/div>$/, `<p style="color:#666">${photos.length > 1 ? `Their ${photos.length} photos are attached.` : "Their photo is attached."}</p></div>`) : html,
        attachments: photos.length ? photos.map((p, i) => ({ filename: `project-photo${photos.length > 1 ? "-" + (i + 1) : ""}.jpg`, content: p.slice(23) })) : undefined,
      }),
    });
    if (!r.ok) return res.status(502).json({ error: "Couldn't send right now. Please call or text (631) 316-7922." });
    // A plan from the NXT-GEN planner is also filed in the portal's Website leads list, where Sean
    // approves or dismisses it. The email above has already gone, so a failure here loses nothing.
    if (portalPlan) await fileInPortal({ name, phone, email, message: clean(b.words, 1200), plan: b.plan, photos, sms_ok: smsOk, sms_text: smsOk ? clean(b.sms_text, 400) : "" });
    // An Ask Nate lead is filed without photos; the page then adds each photo to it with the ticket returned here.
    if (portalNate) {
      const id = await fileInPortal({ name, phone, email, message: `From Ask Nate on the website.\nTown: ${town}\nBest way to reach them: ${prefer || "not chosen"}\n\n${message}`.slice(0, 2950), plan: null, photos: [], sms_ok: smsOk, sms_text: smsOk ? clean(b.sms_text, 400) : "" });
      return res.status(200).json(id ? { ok: true, lead: id, up: newUploadTicket(id) } : { ok: true });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: "Couldn't send right now. Please call or text (631) 316-7922." });
  }
}
