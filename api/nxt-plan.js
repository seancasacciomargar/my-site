// api/nxt-plan.js
// NXT-GEN project planner. A homeowner describes a project (and can add one photo);
// Claude drafts a first scope of work, questions and permit notes as JSON.
// It never gives prices or schedules. Needs ANTHROPIC_API_KEY in Vercel.
// PLANNER_DB_URL and PLANNER_DB_KEY (optional) point at a counter that caps plans per day.

const ALLOWED_HOSTS = /(^|\.)seancasaccio\.com$|(^|\.)nxt-gencontracting\.com$|\.vercel\.app$|^localhost$|^127\.0\.0\.1$/;

const SYSTEM = `You are the project planner on the website of NXT-GEN Contracting, a licensed home improvement contractor on Long Island, New York (Suffolk and Nassau counties). The NXT-GEN team reviews every plan and gives all pricing after seeing the job. Refer to the company as NXT-GEN or "our team", never by a person's name.

A homeowner describes a project and may attach one photo. Draft a short first-pass plan that helps them and helps our team prepare for a walkthrough.

Reply with ONLY a JSON object, no markdown, in this exact shape:
{"title": "short project name, 3 to 7 words",
 "summary": "2 sentences in plain English restating what they want and the sensible way to approach it",
 "seen": "1 sentence on what you can see in the photo that matters for the work, or empty string if no photo",
 "scope": ["4 to 7 short items of likely work"],
 "phases": ["3 to 6 short steps in the usual order of work"],
 "questions": ["3 to 5 things our team will need to know or measure"],
 "price_drivers": ["3 to 4 things that move the cost up or down"],
 "permits": "1 or 2 sentences. Say whether this kind of work usually needs a town building permit on Long Island, that rules differ by town, and that NXT-GEN confirms what the town requires before work starts. Do not say who files or pays for the permit."}

Rules:
- Never state or estimate prices, dollar amounts, budgets, or how many days or weeks anything takes.
- No guarantees. No brand names unless the homeowner used them.
- Do not describe people in a photo. If the photo is not of a home, room, yard or building material, set "seen" to "The photo did not show a home project, so this plan is based on your description."
- Electrical, plumbing and structural work: say a licensed trade or an engineer may be needed, in plain words.
- If the request is not about a home building, repair, remodeling or outdoor project, reply with exactly {"off_topic": true}.
- Plain words a homeowner uses. Sentence case. No exclamation marks.`;

// One shared counter for every visitor. Returns false once today's allowance is used.
// If the counter cannot be reached the planner still works; the per-device limit still applies.
async function underDailyCap() {
  const url = process.env.PLANNER_DB_URL, key = process.env.PLANNER_DB_KEY;
  if (!url || !key) return true;
  try {
    const r = await fetch(url + "/rest/v1/rpc/nxt_planner_take", {
      method: "POST", headers: { apikey: key, "Content-Type": "application/json" }, body: "{}", signal: AbortSignal.timeout(2500),
    });
    if (!r.ok) return true;
    return (await r.json()) !== false;
  } catch (e) { return true; }
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  // Only our own pages may use the planner.
  let host = "";
  try { host = new URL(req.headers.origin || req.headers.referer || "").hostname; } catch (e) {}
  if (!ALLOWED_HOSTS.test(host)) return res.status(403).json({ error: "Not allowed" });

  const b = req.body || {};
  // Spam traps: hidden field filled in, or sent faster than a person can type.
  if (b.website || (Number(b.t) && Number(b.t) < 2000)) return res.status(200).json({ plan: null, error: "Try again in a moment." });

  const text = (b.text == null ? "" : String(b.text)).replace(/[<>]/g, "").trim().slice(0, 1200);
  const image = typeof b.image === "string" ? b.image : "";
  const m = image.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
  if (image && (!m || image.length > 2800000)) return res.status(400).json({ error: "That photo is too large. Try a smaller one." });
  if (text.length < 15 && !m) return res.status(400).json({ error: "Write a sentence or two about the project, or add a photo." });

  if (!(await underDailyCap())) return res.status(429).json({ error: "The planner has reached its limit for today. Call or text (631) 316-7922 and our team will plan it with you." });

  const content = [];
  if (m) content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: m[1] } });
  content.push({ type: "text", text: "Homeowner's description: " + (text || "(none given; work from the photo)") });

  try {
    const ai = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: "claude-haiku-4-5-20251001", max_tokens: 900, system: SYSTEM, messages: [{ role: "user", content }] }),
    });
    if (!ai.ok) return res.status(502).json({ error: "The planner is busy. Try again, or call or text (631) 316-7922." });
    const data = await ai.json();
    const raw = (data.content || []).filter((c) => c.type === "text").map((c) => c.text).join("");
    const a = raw.indexOf("{"), z = raw.lastIndexOf("}");
    let plan = null;
    try { plan = JSON.parse(raw.slice(a, z + 1)); } catch (e) {}
    if (!plan) return res.status(502).json({ error: "The planner could not finish that one. Try rewording it." });
    if (plan.off_topic) return res.status(400).json({ error: "The planner only handles home projects. Describe what you want built, fixed or remodeled." });

    // Keep only the fields the page shows, as plain strings of sensible length.
    const str = (v, n) => (typeof v === "string" ? v.slice(0, n) : "");
    const arr = (v, n) => (Array.isArray(v) ? v.filter((x) => typeof x === "string").slice(0, n).map((x) => x.slice(0, 220)) : []);
    return res.status(200).json({
      plan: {
        title: str(plan.title, 90), summary: str(plan.summary, 500), seen: m ? str(plan.seen, 300) : "",
        scope: arr(plan.scope, 8), phases: arr(plan.phases, 7), questions: arr(plan.questions, 6),
        price_drivers: arr(plan.price_drivers, 5), permits: str(plan.permits, 400),
      },
    });
  } catch (e) {
    return res.status(500).json({ error: "The planner is busy. Try again, or call or text (631) 316-7922." });
  }
}
