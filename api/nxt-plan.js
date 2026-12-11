// api/nxt-plan.js
// NXT-GEN project planner. A homeowner describes a project (and can add one photo);
// Claude drafts a first scope of work and questions as JSON; the permit note is fixed wording.
// It never gives prices or schedules. Needs ANTHROPIC_API_KEY in Vercel.
// Daily caps and the own-pages-only check live in _guard.js.

import { blocked } from "./_guard.js";

// The permit note is fixed wording, not written by the model, so it never claims a job does or does not need a permit.
const PERMITS = "Permit rules vary by town on Long Island. If anything is needed, our team will handle it.";

const SYSTEM = `You are the project planner on the website of NXT-GEN Contracting, a licensed home improvement contractor on Long Island, New York (Suffolk and Nassau counties). The NXT-GEN team reviews every plan and gives all pricing after seeing the job. Refer to the company as NXT-GEN or "our team", never by a person's name.

A homeowner describes a project and may attach one photo. Draft a short first-pass plan that helps them and helps our team prepare for a walkthrough.

Reply with ONLY a JSON object, no markdown, in this exact shape:
{"title": "short project name, 3 to 7 words",
 "summary": "2 sentences in plain English restating what they want and the sensible way to approach it",
 "seen": "1 sentence on what you can see in the photo that matters for the work, or empty string if no photo",
 "scope": ["4 to 7 short items of likely work"],
 "phases": ["3 to 6 short steps in the usual order of work"],
 "questions": ["3 to 5 things our team will need to know or measure"],
 "price_drivers": ["3 to 4 things that move the cost up or down"]}

Rules:
- Never state or estimate prices, dollar amounts, budgets, or how many days or weeks anything takes.
- No guarantees. No brand names unless the homeowner used them.
- Permits: never say whether this work needs a permit, often needs one, or does not need one. If permits come up at all, say only that our team handles any that are needed.
- Do not describe people in a photo. If the photo is not of a home, room, yard or building material, set "seen" to "The photo did not show a home project, so this plan is based on your description."
- Electrical, plumbing and structural work: say a licensed trade or an engineer may be needed, in plain words.
- If the request is not about a home building, repair, remodeling or outdoor project, reply with exactly {"off_topic": true}.
- Plain words a homeowner uses. Sentence case. No exclamation marks.`;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const b = req.body || {};
  // Spam traps: hidden field filled in, or sent faster than a person can type.
  if (b.website || (Number(b.t) && Number(b.t) < 2000)) return res.status(200).json({ plan: null, error: "Try again in a moment." });

  const text = (b.text == null ? "" : String(b.text)).replace(/[<>]/g, "").trim().slice(0, 1200);
  const image = typeof b.image === "string" ? b.image : "";
  const m = image.match(/^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/);
  if (image && (!m || image.length > 2800000)) return res.status(400).json({ error: "That photo is too large. Try a smaller one." });
  if (text.length < 15 && !m) return res.status(400).json({ error: "Write a sentence or two about the project, or add a photo." });

  if (await blocked(req, res, "planner")) return;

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
        price_drivers: arr(plan.price_drivers, 5), permits: PERMITS,
      },
    });
  } catch (e) {
    return res.status(500).json({ error: "The planner is busy. Try again, or call or text (631) 316-7922." });
  }
}
