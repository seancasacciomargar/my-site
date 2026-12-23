#!/usr/bin/env python3
"""Builds the NXT-GEN service pages (nxtgen/<slug>.html) from the data in PAGES below.

Run from the repo root:  python3 tools/build_service_pages.py
The look (colors, header, footer, buttons) is copied from nxtgen/testimonials.html so every page matches the site.

Rules for the words on these pages:
- Only real job photos (files in nxtgen/img, captions as in nxtgen/proof.js) and only Google reviews quoted word for word.
- Dollar figures are the Design Studio planning ranges and nothing else. Timing uses "typically".
- Permits: rules vary by town and our team handles what is needed. Never say a permit is or is not required.
- "Our own crew" is claimed only for trades NXT-GEN's own crews do.
After adding a page: add its path to middleware.js, vercel.json (the send-everything-home redirect) and nxtgen/sitemap.xml.
"""
import html, json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHELL = (ROOT / "nxtgen/testimonials.html").read_text(encoding="utf-8")
CSS = SHELL[SHELL.index("<style>") + 7 : SHELL.index("</style>")]
PHONE, TEL = "(631) 316-7922", "+16313167922"
SITE = "https://nxt-gencontracting.com"
GREV = "https://g.page/r/CSR5E81CeHT-EBM"
BBB = "https://www.bbb.org/us/ny/bellport/profile/residential-general-contractor/nxt-gen-contracting-inc-0121-87178727"
STUDIO = "https://portal.nxt-gencontracting.com/studio/"
PERMIT = "Permit rules vary by town on Long Island. If anything is needed, our team will handle it."
ADDS_TIME = "Special orders, back orders, permits and inspections can add time, and your written estimate states the real duration."

PAGES = {
    "flooring": {
        "title": "Flooring Contractor on Long Island | Hardwood, Vinyl Plank, Refinishing | NXT-GEN Contracting",
        "desc": "Hardwood, vinyl plank and floor refinishing across Suffolk and Nassau, installed by NXT-GEN's own crew. See real jobs, planning ranges and typical timing, then get a free written estimate.",
        "crumb": "Flooring",
        "h1": "Flooring on Long Island, installed by our own crew.",
        "lede": "Vinyl plank, hardwood, refinishing and stairs across Suffolk and Nassau. The people who measure your floors are the people who install them.",
        "hero": ("em-living", "Refinished hardwood, recessed lighting and paint on a job in East Meadow"),
        "does_h": "What we do with floors",
        "does": [
            ("Luxury vinyl plank", "Click-together and glue-down plank for kitchens, basements, bedrooms and whole floors."),
            ("Hardwood installation", "New hardwood, plus patching and board matching where an old floor meets a new one."),
            ("Sanding and refinishing", "The hardwood you already have, sanded, stained and finished."),
            ("Stairs", "Treads, risers and handrails that match the floor they lead to."),
            ("Tile and carpet", "Tile for kitchens, baths and entries. Carpet for bedrooms and basements."),
            ("The finish work", "Baseboard, quarter round and clean transitions between rooms."),
        ],
        "crew_p": [
            "NXT-GEN's own crew installs your floors. We do not hand your job to a subcontracted crew, so there is no second company adding its markup to your price.",
            "The same people are in your home from the first day to the final walkthrough. The project is owner-led, and you can follow it in your client portal as it happens.",
        ],
        "shots": [
            ("em-stairs", "East Meadow: refinished floors and staircase"),
            ("sj-floor", "St. James: vinyl plank flooring"),
            ("oak-liv-a", "Living room hardwood, refinished"),
            ("lvp-bedroom", "LVP flooring"),
            ("stairs-oak", "Stair treads, risers and handrail"),
            ("bed-hardwood", "Bedroom hardwood, refinished"),
            ("office-floor", "Plank flooring and paint"),
            ("em-bedroom", "East Meadow: plank flooring and built-in shelves"),
        ],
        "time": "New or refinished floors typically take 2 to 5 working days on site once materials are in. " + ADDS_TIME,
        "ranges": ["Under $3,000", "$3,000 to $7,000", "$7,000 to $15,000", "Over $15,000"],
        "ranges_note": "These are the budget ranges homeowners plan with in our Design Studio. Where a floor lands depends on the material, the size of the rooms, stairs, add-ons and special orders. It is a planning guide, not a quote.",
        "value": "In central Suffolk, homes with new or refinished floors sold for about 1.9% more than similar homes without.",
        "value_src": "From Sean Casaccio's analysis of OneKey&reg; MLS closed single-family sales on Long Island, Nov 2024 to Nov 2026 (14,997 sales). An estimate, not an appraisal and not a guarantee for any one home.",
        "review": ("Carla C.", "paint, flooring and carpet", "He did an amazing job painting, updating the flooring in my kitchen, and installing brand-new carpet in my basement. Everything came out beautiful, and I\u2019m so happy with how everything turned out!"),
        "faq": [
            ("How long does a flooring job take?", "Typically 2 to 5 working days on site once materials are in. " + ADDS_TIME),
            ("Should I refinish my hardwood or replace it?", "If the boards are solid and thick enough to sand, refinishing usually brings them back, and damaged boards can be patched and matched. Our team looks at the floor before recommending either."),
            ("Can you match new boards to the hardwood I already have?", "Yes. We patch and weave in new boards, then sand and stain the area so old and new read as one floor."),
            ("Is vinyl plank a good choice for a kitchen or basement?", "It is a popular one. Most luxury vinyl plank is made to handle water on its surface. The subfloor underneath still has to be dry and flat, which our team checks first."),
            ("Do I need a permit for new floors?", PERMIT),
            ("Where do you work?", "Across Suffolk and Nassau counties on Long Island. We are based in Bellport."),
        ],
        "form_ph": "Which rooms, about how big, and what is on the floor now?",
        "service_type": "Flooring installation and refinishing",
    },
}

E = html.escape

EXTRA_CSS = """
/* ---- service pages ---- */
.sv-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(24px,4vw,56px);align-items:center}
.sv-hero figure{margin:0;border-radius:18px;overflow:hidden;border:1px solid var(--line);aspect-ratio:4/3}
.sv-hero figure img{width:100%;height:100%;object-fit:cover}
.sv-trust{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:22px;font-size:.95rem;color:var(--muted)}
.sv-trust a{color:var(--ink);text-decoration:none;border-bottom:1px solid var(--gold)}
.sv-trust b{color:var(--gold)}
.sv-sec{padding:clamp(44px,7vw,84px) 0;border-top:1px solid var(--line);scroll-margin-top:calc(var(--hh,64px) + 6px)}
.sv-sec>.wrap>h2{max-width:20ch}
.sv-sec>.wrap>.lede{margin-top:14px}
.sv-does{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line);border-radius:16px;overflow:hidden;margin-top:30px}
.sv-does div{background:var(--surface);padding:22px}
.sv-does h3{font-size:1.08rem}
.sv-does p{margin:8px 0 0;color:var(--muted);font-size:.96rem}
.sv-crew{background:var(--surface)}
.sv-crew .in{display:grid;grid-template-columns:.9fr 1.1fr;gap:clamp(24px,5vw,70px);align-items:start}
.sv-crew h2{color:var(--gold)}
.sv-crew p{margin:0 0 14px;font-size:1.1rem;max-width:56ch}
.sv-crew ul{list-style:none;padding:0;margin:20px 0 0;display:grid;gap:10px}
.sv-crew li{padding-left:26px;position:relative;font-weight:600}
.sv-crew li::before{content:"";position:absolute;left:0;top:.5em;width:14px;height:3px;background:var(--gold)}
.sv-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:30px}
.sv-grid button{position:relative;padding:0;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--surface);cursor:zoom-in;aspect-ratio:1;color:inherit;font:inherit}
.sv-grid img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.sv-grid button:hover img{transform:scale(1.04)}
.sv-grid span{position:absolute;left:0;right:0;bottom:0;padding:26px 10px 9px;font-size:.82rem;line-height:1.3;text-align:left;background:linear-gradient(transparent,rgba(0,0,0,.82))}
.sv-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:30px}
.sv-facts>div{border:1px solid var(--line);border-radius:16px;padding:22px;background:var(--surface)}
.sv-facts h3{color:var(--gold);font-size:1rem}
.sv-facts p{margin:10px 0 0}
.sv-facts ul{margin:12px 0 0;padding:0;list-style:none;display:grid;gap:6px;font-weight:700}
.sv-facts small{display:block;margin-top:12px;color:var(--muted);font-size:.8rem;line-height:1.45}
.sv-steps{counter-reset:s;list-style:none;padding:0;margin:30px 0 0;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.sv-steps li{counter-increment:s;border-top:3px solid var(--gold);padding-top:14px}
.sv-steps li::before{content:counter(s);font-variation-settings:var(--wide);font-weight:800;font-size:1.5rem;color:var(--gold)}
.sv-steps h3{margin-top:6px;font-size:1.05rem}
.sv-steps p{margin:8px 0 0;color:var(--muted);font-size:.95rem}
.sv-quote{margin:30px 0 0;border-left:3px solid var(--gold);padding:4px 0 4px 22px;max-width:62ch}
.sv-quote blockquote{margin:0;font-size:1.2rem;line-height:1.5}
.sv-quote figcaption{margin-top:12px;color:var(--muted);font-size:.95rem}
.sv-quote figcaption a{color:var(--gold)}
.sv-faq{margin-top:26px;max-width:74ch}
.sv-faq details{border-bottom:1px solid var(--line)}
.sv-faq summary{cursor:pointer;padding:18px 34px 18px 0;font-weight:700;font-size:1.06rem;list-style:none;position:relative}
.sv-faq summary::-webkit-details-marker{display:none}
.sv-faq summary::after{content:"+";position:absolute;right:4px;top:14px;font-size:1.5rem;color:var(--gold);font-weight:400}
.sv-faq details[open] summary::after{content:"\\2212"}
.sv-faq p{margin:0 0 18px;color:var(--muted)}
.sv-form{display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(24px,5vw,64px);align-items:start}
.sv-form form{border:1px solid var(--line);border-radius:18px;background:var(--surface);padding:clamp(18px,3vw,28px)}
.sv-form .two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.sv-f{margin-top:14px}
.sv-f:first-child{margin-top:0}
.sv-f label{display:block;font-weight:600;font-size:.93rem;margin-bottom:6px}
.sv-f input,.sv-f textarea{width:100%;padding:13px 14px;border-radius:10px;border:1.5px solid var(--line);background:var(--paper);color:var(--ink);font:inherit;font-size:16px}
.sv-f textarea{min-height:104px;resize:vertical}
.sv-f input:focus,.sv-f textarea:focus{outline:none;border-color:var(--blue)}
.sv-ck{display:flex;gap:12px;align-items:flex-start;margin-top:16px;font-size:.84rem;color:var(--muted);line-height:1.45}
.sv-ck input{width:20px;height:20px;margin-top:2px;flex:none;accent-color:var(--gold)}
.sv-hp{position:absolute;left:-9999px;height:0;overflow:hidden}
.sv-out{margin-top:14px;font-weight:600}
.sv-out.err{color:#FF8D7A}
.sv-out.ok{color:#7FD6A3}
.skip{position:absolute;left:-9999px;top:8px;z-index:200;background:var(--gold);color:var(--gold-ink);padding:10px 16px;border-radius:8px;font-weight:700}
.skip:focus{left:8px}
@media(max-width:980px){.sv-hero,.sv-crew .in,.sv-form{grid-template-columns:1fr}.sv-does{grid-template-columns:1fr 1fr}.sv-grid{grid-template-columns:repeat(3,1fr)}.sv-facts{grid-template-columns:1fr}.sv-steps{grid-template-columns:1fr 1fr}}
@media(max-width:600px){.sv-does{grid-template-columns:1fr}.sv-grid{grid-template-columns:1fr 1fr}.sv-steps{grid-template-columns:1fr}.sv-form .two{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.sv-grid img{transition:none}}
"""

STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.47 5.36 5.86.67-4.34 3.98 1.17 5.79L10 14.5l-5.16 2.9 1.17-5.79L1.67 7.63l5.86-.67z"/></svg>'


def build(slug, p):
    url = f"{SITE}/{slug}"
    hero, hero_alt = p["hero"]
    schema = {
        "@context": "https://schema.org",
        "@graph": [
            {"@type": "Service", "@id": url + "#service", "name": p["crumb"], "serviceType": p["service_type"], "url": url, "description": p["desc"],
             "areaServed": [{"@type": "AdministrativeArea", "name": "Suffolk County, New York"}, {"@type": "AdministrativeArea", "name": "Nassau County, New York"}],
             "provider": {"@type": "HomeAndConstructionBusiness", "@id": SITE + "/#business", "name": "NXT-GEN Contracting INC", "url": SITE + "/", "telephone": TEL,
                          "address": {"@type": "PostalAddress", "addressLocality": "Bellport", "addressRegion": "NY", "addressCountry": "US"}}},
            {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]},
            {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "NXT-GEN Contracting", "item": SITE + "/"}, {"@type": "ListItem", "position": 2, "name": p["crumb"], "item": url}]},
        ],
    }
    head = SHELL[: SHELL.index("<style>")]
    head = re.sub(r"<title>.*?</title>", f"<title>{E(p['title'])}</title>", head, flags=re.S)
    head = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{E(p["desc"])}">', head)
    head = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', head)
    head = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{E(p["title"])}">', head)
    head = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{E(p["desc"])}">', head)
    head = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">', head)
    head = re.sub(r'<meta property="og:image" content="[^"]*">', f'<meta property="og:image" content="{SITE}/nxtgen/img/{hero}.jpg">', head)
    header = SHELL[SHELL.index('<header class="top">') : SHELL.index("</header>") + 9].replace(' aria-current="page"', "")
    footer = SHELL[SHELL.index("<footer>") : SHELL.index("</footer>") + 9]

    does = "".join(f"<div><h3>{E(t)}</h3><p>{E(d)}</p></div>" for t, d in p["does"])
    shots = "".join(f'<button type="button" data-i="{i}" aria-label="Open photo: {E(c)}"><img src="/nxtgen/img/{k}-s.jpg" alt="{E(c)}" loading="lazy" width="640" height="640"><span>{E(c)}</span></button>' for i, (k, c) in enumerate(p["shots"]))
    ranges = "".join(f"<li>{E(r)}</li>" for r in p["ranges"])
    faq = "".join(f"<details><summary>{E(q)}</summary><p>{E(a)}</p></details>" for q, a in p["faq"])
    who, job, quote = p["review"]

    return f"""{head}<style>{CSS}{EXTRA_CSS}</style>
<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>
</head>

<body>
<a class="skip" href="#main">Skip to the page</a>

{header}

<main id="main">
<section class="open">
  <div class="wrap sv-hero">
    <div>
      <p class="crumb"><a href="/">NXT-GEN Contracting</a> / {E(p['crumb'])}</p>
      <h1>{E(p['h1'])}</h1>
      <p class="lede">{E(p['lede'])}</p>
      <div class="row" style="margin-top:26px">
        <a class="btn gold" href="#estimate">Get a free written estimate</a>
        <a class="btn" href="{STUDIO}" target="_blank" rel="noopener">Try it in the 3D Design Studio</a>
      </div>
      <p class="sv-trust">
        <span><b aria-hidden="true">&#9733;</b> <a href="{GREV}" target="_blank" rel="noopener">5.0 on Google</a></span>
        <span><a href="{BBB}" target="_blank" rel="noopener">A+ with the Better Business Bureau</a></span>
        <span>Suffolk County License HI-73351</span>
      </p>
    </div>
    <figure><img src="/nxtgen/img/{hero}.jpg" alt="{E(hero_alt)}" width="640" height="480" fetchpriority="high"></figure>
  </div>
</section>

<section class="sv-sec">
  <div class="wrap">
    <h2>{E(p['does_h'])}</h2>
    <div class="sv-does">{does}</div>
  </div>
</section>

<section class="sv-sec sv-crew">
  <div class="wrap in">
    <h2>Our own crew. Start to finish.</h2>
    <div>
      {''.join(f'<p>{E(t)}</p>' for t in p['crew_p'])}
      <ul><li>No subcontracted crews</li><li>No middleman markup</li><li>The same people every day</li></ul>
    </div>
  </div>
</section>

<section class="sv-sec">
  <div class="wrap">
    <h2>Real jobs. Our photos.</h2>
    <p class="lede">Every photo here is a job our crew finished. Tap one to see it larger.</p>
    <div class="sv-grid" id="grid">{shots}</div>
    <div class="row" style="margin-top:22px"><a class="btn" href="/#ba">See before and after</a><a class="btn" href="/#work">More recent work</a></div>
  </div>
</section>

<section class="sv-sec">
  <div class="wrap">
    <h2>What to expect</h2>
    <div class="sv-facts">
      <div><h3>How long it takes</h3><p>{E(p['time'])}</p></div>
      <div><h3>Planning ranges</h3><ul>{ranges}</ul><small>{E(p['ranges_note'])}</small></div>
      <div><h3>What it adds</h3><p>{E(p['value'])}</p><small>{p['value_src']}</small></div>
    </div>
    <ol class="sv-steps">
      <li><h3>Tell us about it</h3><p>Use the form below, the project planner, or call or text. Photos help.</p></li>
      <li><h3>A written estimate</h3><p>Free, built line by line for your home, so you see where every dollar goes.</p></li>
      <li><h3>Our crew does the work</h3><p>The same people from the first day to the final walkthrough.</p></li>
      <li><h3>Follow it in your portal</h3><p>Photos, updates, documents and payments in one place.</p></li>
    </ol>
  </div>
</section>

<section class="sv-sec">
  <div class="wrap">
    <h2>What a customer said</h2>
    <figure class="sv-quote">
      <span class="stars" role="img" aria-label="5 out of 5 stars">{STAR * 5}</span>
      <blockquote>&ldquo;{E(quote)}&rdquo;</blockquote>
      <figcaption>{E(who)}, {E(job)}. A Google review, quoted word for word. <a href="{GREV}" target="_blank" rel="noopener">Read every review on Google</a></figcaption>
    </figure>
  </div>
</section>

<section class="sv-sec">
  <div class="wrap">
    <h2>Questions people ask</h2>
    <div class="sv-faq">{faq}</div>
  </div>
</section>

<section class="sv-sec" id="estimate">
  <div class="wrap sv-form">
    <div>
      <h2>Get a free written estimate</h2>
      <p class="lede">Tell us what you have in mind. A person on our team reads this and gets back to you.</p>
      <p style="margin-top:18px">Rather talk? Call or text <a href="tel:{TEL}" style="color:var(--gold);font-weight:700">{PHONE}</a>.</p>
      <p style="color:var(--muted)">Want a plan first? <a href="/#tools">Use the project planner</a> or <a href="/#tools">ask Nailed-It Nate</a>.</p>
    </div>
    <form id="f" novalidate>
      <div class="sv-hp" aria-hidden="true"><label>Website <input id="f_web" tabindex="-1" autocomplete="off"></label></div>
      <div class="sv-f"><label for="f_name">Your name</label><input id="f_name" autocomplete="name" required></div>
      <div class="two">
        <div class="sv-f"><label for="f_phone">Cell</label><input id="f_phone" type="tel" inputmode="tel" autocomplete="tel"></div>
        <div class="sv-f"><label for="f_email">Email</label><input id="f_email" type="email" inputmode="email" autocomplete="email"></div>
      </div>
      <div class="sv-f"><label for="f_town">Town</label><input id="f_town" autocomplete="address-level2"></div>
      <div class="sv-f"><label for="f_msg">About the project</label><textarea id="f_msg" maxlength="1500" placeholder="{E(p['form_ph'])}"></textarea></div>
      <label class="sv-ck"><input type="checkbox" id="f_ok"><span id="f_ok_t">Text me about my project. Message frequency varies. Message and data rates may apply. Reply STOP to stop. Agreeing is not a condition of buying anything.</span></label>
      <div class="row" style="margin-top:18px"><button class="btn gold" id="f_go" type="submit">Send to our team</button></div>
      <p class="sv-out" id="f_out" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>
</main>

{footer}

<div class="dock">
  <a class="btn" href="tel:{TEL}">Call</a>
  <a class="btn" href="sms:{TEL}?&body=Hi%2C%20I%20found%20NXT-GEN%20online%20and%20">Text</a>
  <a class="btn gold" href="#estimate">Free estimate</a>
</div>

<div class="lightbox" id="lb" role="dialog" aria-modal="true" aria-label="Photo">
  <button id="lb_x" aria-label="Close">&times;</button>
  <button class="nav prev" id="lb_p" aria-label="Previous photo">&lsaquo;</button>
  <button class="nav next" id="lb_n" aria-label="Next photo">&rsaquo;</button>
  <img id="lb_i" alt=""><p id="lb_c"></p>
</div>

<script>
/* Service page: {slug}. Built by tools/build_service_pages.py. Edit the data there, not this file. */
const $=id=>document.getElementById(id);
const SHOTS={json.dumps([[k, c] for k, c in p['shots']], ensure_ascii=False)};
const PAGE={json.dumps(slug)};
const hh=()=>document.documentElement.style.setProperty('--hh',document.querySelector('.top').offsetHeight+'px'); hh(); addEventListener('resize',hh);

/* photo viewer */
let cur=0, opener=null;
function show(i){{ cur=(i+SHOTS.length)%SHOTS.length; $('lb_i').src='/nxtgen/img/'+SHOTS[cur][0]+'.jpg'; $('lb_i').alt=SHOTS[cur][1]; $('lb_c').textContent=SHOTS[cur][1]; }}
function openLb(i,from){{ opener=from; show(i); $('lb').classList.add('on'); $('lb_x').focus(); }}
function closeLb(){{ $('lb').classList.remove('on'); if(opener) opener.focus(); }}
$('grid').addEventListener('click',e=>{{ const b=e.target.closest('button'); if(b) openLb(+b.dataset.i,b); }});
$('lb_x').onclick=closeLb; $('lb_p').onclick=()=>show(cur-1); $('lb_n').onclick=()=>show(cur+1);
$('lb').addEventListener('click',e=>{{ if(e.target===$('lb')) closeLb(); }});
addEventListener('keydown',e=>{{ if(!$('lb').classList.contains('on')) return; if(e.key==='Escape') closeLb(); if(e.key==='ArrowLeft') show(cur-1); if(e.key==='ArrowRight') show(cur+1); }});

/* estimate form: goes to the same place as the home page's contact form (/api/lead) */
const T0=Date.now();
$('f').addEventListener('submit',async e=>{{
  e.preventDefault();
  const v=id=>$(id).value.trim(), out=$('f_out'), btn=$('f_go'), name=v('f_name'), phone=v('f_phone'), email=v('f_email'), town=v('f_town'), ok=$('f_ok').checked;
  const say=(cls,msg)=>{{ out.className='sv-out '+cls; out.textContent=msg; }};
  if(!name){{ say('err','Please add your name.'); $('f_name').focus(); return; }}
  if(phone.replace(/\\D/g,'').length<10&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){{ say('err','Please add a cell number or an email so we can reach you.'); $('f_phone').focus(); return; }}
  if(ok&&phone.replace(/\\D/g,'').length<10){{ say('err','Add your cell number to get texts, or untick the box.'); $('f_phone').focus(); return; }}
  btn.disabled=true; btn.textContent='Sending'; say('','');
  try{{
    const r=await fetch('/api/lead',{{method:'POST',headers:{{'Content-Type':'application/json'}},body:JSON.stringify({{type:'construction',site:'nxtgen',page:PAGE+' page',name:name,phone:phone,email:email,
      message:('Service page: '+PAGE+(town?'\\nTown: '+town:'')+'\\n\\n'+v('f_msg')).slice(0,1900),sms_ok:ok,sms_text:ok?$('f_ok_t').textContent:'',website:$('f_web').value,t:Date.now()-T0}})}});
    let d={{}}; try{{ d=await r.json(); }}catch(_){{}}
    if(r.ok){{ $('f').reset(); say('ok','Sent. Thank you, '+name.split(' ')[0]+'. Our team will be in touch. For anything urgent, call or text {PHONE}.'); }}
    else say('err',d.error||'That did not send. Please call or text {PHONE}.');
  }}catch(_){{ say('err','That did not send. Check your connection, or call or text {PHONE}.'); }}
  btn.disabled=false; btn.textContent='Send to our team';
}});
</script>
</body>
</html>
"""


if __name__ == "__main__":
    for slug, page in PAGES.items():
        out = ROOT / "nxtgen" / f"{slug}.html"
        out.write_text(build(slug, page), encoding="utf-8")
        print("built", out.relative_to(ROOT), out.stat().st_size, "bytes")
