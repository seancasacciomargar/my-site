/* NXT-GEN Contracting: reviews, job photos and job types.
   One copy, used by the home page (/nxtgen/index.html) and the reviews page (/nxtgen/testimonials.html).
   Every review here is a real one, quoted word for word. Do not add a review that did not come from a customer. */

/* Real reviews from our Google profile, quoted word for word (an ellipsis marks where a longer review is cut). Never edit the wording.
   Each is shown next to the kind of job it was written about. */
const GREV='https://g.page/r/CSR5E81CeHT-EBM';
const STAR='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.47 5.36 5.86.67-4.34 3.98 1.17 5.79L10 14.5l-5.16 2.9 1.17-5.79L1.67 7.63l5.86-.67z"/></svg>';
const REVIEWS={
  ron:{who:'Ron S.',job:'kitchen renovation',q:"We couldn't be happier with our kitchen renovation! The construction crew was hardworking, respectful, and attentive to every detail. … Don't want to leave out that we came in at budget!!! No extra surprises"},
  kim:{who:'Kimberly C.',job:'kitchen refresh',q:"He refreshed my kitchen cabinets with a new color, added a beautiful backsplash, and updated the fixtures, completely changing the look of my kitchen. His crew works insanely fast but is also very thorough, and the quality of their work really shows."},
  nick:{who:'Nicholas C.',job:'getting a home ready to sell',q:"They took a property that needed a significant amount of work and completely transformed it into a clean, fresh, market-ready home. … they understood the goal of getting the property into the best possible condition to sell and they delivered exactly that."},
  carla:{who:'Carla C.',job:'paint, flooring and carpet',q:"He did an amazing job painting, updating the flooring in my kitchen, and installing brand-new carpet in my basement. Everything came out beautiful, and I’m so happy with how everything turned out!"},
  carla2:{who:'Carla C.',job:'paint, flooring and carpet',q:"I can be very indecisive when it comes to choosing colors and materials, and he took the time to show me so many different options without ever making me feel rushed or pressured."},
  mike:{who:'Mike T.',job:'flood restoration',q:"NXT-Gen Contracting took on a complete restoration of my home after it suffered extensive flooding, and I cannot say enough good things about the work they did. … You would never know what the house looked like before."},
  ron2:{who:'Ron S.',job:'kitchen renovation',q:"If you're looking for quality work, a fantastic crew, and an owner who truly stands behind his work, look no further."}};
/* The reviews section: each Google review at more length. Paragraphs are word for word; an ellipsis paragraph marks where one was left out. */
const REV_LONG=[
  ['ron',["We couldn't be happier with our kitchen renovation! The construction crew was hardworking, respectful, and attentive to every detail. They took a lot of pride in their work, kept everything organized and super clean.","A special thank-you to Sean, the owner, who was wonderful to work with. He was responsive, accommodating, professional, and genuinely cared about making sure we were happy with the results. It's very obvious that customer satisfaction and quality workmanship are extremely important to him.","…","Don't want to leave out that we came in at budget!!! No extra surprises - should have stared with that lol!"]],
  ['mike',["NXT-Gen Contracting took on a complete restoration of my home after it suffered extensive flooding, and I cannot say enough good things about the work they did. The house had to be completely gutted, right down to the studs and subfloor, and the entire project was coordinated from start to finish. They brought in licensed electricians, plumbers, and HVAC technicians, along with their own crews to handle the insulation, sheetrock, painting, and all the finishing work.","From the initial demolition to the final details, the entire process was handled with an incredible level of professionalism, coordination, and attention to detail. The quality of the workmanship truly exceeded my expectations. They went above and beyond, and the end result is absolutely beautiful. You would never know what the house looked like before."]],
  ['nick',["I cannot recommend NXT-GEN Contracting enough! They did an absolutely unbelievable job preparing my mother’s home for sale, and the transformation was incredible.","…","They took a property that needed a significant amount of work and completely transformed it into a clean, fresh, market-ready home. Their attention to detail and quality of work were exceptional, and they handled everything professionally from start to finish.","What I appreciated most was that they understood the goal of getting the property into the best possible condition to sell and they delivered exactly that. The difference was night and day."]],
  ['carla',["From start to finish, the entire experience was wonderful! He did an amazing job painting, updating the flooring in my kitchen, and installing brand-new carpet in my basement. Everything came out beautiful, and I’m so happy with how everything turned out!","What really stood out to me was his patience, professionalism, and willingness to go above and beyond. I can be very indecisive when it comes to choosing colors and materials, and he took the time to show me so many different options without ever making me feel rushed or pressured. He was incredibly understanding and always available to answer any questions I had, no matter the time of day."]],
  ['kim',["He did such a great job at my mom’s house that I ended up hiring him to do work on mine too! He refreshed my kitchen cabinets with a new color, added a beautiful backsplash, and updated the fixtures, completely changing the look of my kitchen. His crew works insanely fast but is also very thorough, and the quality of their work really shows. He’s patient, easy to work with, and always willing to answer any questions. I’m so happy with everything he’s done and will keep him in mind for future projects!"]]];

/* ================= job photos ================= */
const SHOTS=[
  ['ext-shake-stone','Shake siding with a stone base and paver walk','Exterior'],['em-living','East Meadow: recessed lighting, paint and refinished hardwood','Interiors'],['kitchen-white','White shaker kitchen','Interiors'],['bath-shower-tub','Tile shower with glass and a soaking tub','Bathrooms'],
  ['hunt-garage-a','Huntington: garage re-sided in shake to match the house','Exterior'],['gutter-guard','Gutter guards over new seamless gutters','Exterior'],['siding-blue','Blue vinyl siding with new white window trim','Exterior'],['pergola-frame','Pergola framing going up over a paver patio','Outdoor'],
  ['ev-charger','EV charger installed beside the garage','Exterior'],['siding-split','Split-level: shake siding and roof','Exterior'],['bath-marble','Marble-look tile bathroom','Bathrooms'],['portico','New portico and front entry','Exterior'],
  ['deck-stairs','Composite deck stairs with white risers and vinyl railings','Outdoor'],['deck-stairs-side','Second set of stairs on the same deck','Outdoor'],['sid-close','Huntington: new shake siding and window trim','Exterior'],['gutter-install','Gutter guards going on','Exterior'],['patio-pavers','Paver patio with plantings','Outdoor'],['bar','Basement bar with reclaimed beams','Interiors'],['cape-dormers','Cape exterior with dormers','Exterior'],
  ['em-stairs','East Meadow: refinished floors and staircase','Interiors'],['deck','Composite deck with vinyl railings','Outdoor'],['stairs-oak','Stair treads, risers and handrail','Interiors'],['ext-colonial','Siding, stonework and roofing','Exterior'],
  ['sj-floor','St. James: vinyl plank flooring','Interiors'],['shower-grey','Tile shower','Bathrooms'],['bedroom-warm','Bedroom flooring and paint','Interiors'],['siding-colonial','Colonial siding and trim','Exterior'],
  ['em-room','East Meadow: new closets, paint and hardwood','Interiors'],['deck-wood','Wood deck with built-in benches','Outdoor'],['room-lights','Recessed lighting, paint and flooring','Interiors'],['bath-vanity','Double vanity','Bathrooms'],
  ['em-bedroom','East Meadow: plank flooring and built-in shelves','Interiors'],['fence-vinyl','Vinyl privacy fence','Outdoor'],['paver-walk','Paver walkway going in','Outdoor'],['hardwood','Refinished hardwood','Interiors'],
  ['bath-navy','Bathroom vanity, lighting and paint','Bathrooms'],['ext-hiranch-sign','Siding and exterior refresh','Exterior'],['deck-steps','Deck stairs and railing','Outdoor'],
  ['bedroom-grey','Upstairs bedroom: flooring, paint and lighting','Interiors'],['bath-tile','Tiled shower and floor','Bathrooms'],['stairs','Oak stair treads','Interiors'],
  ['office-floor','Plank flooring and paint','Interiors'],['closet','Built-in closet','Interiors'],['lower-level','Lower level: LVP flooring and paint','Interiors'],
  ['ext-shake-close','Shake siding over brick','Exterior'],['patio-a','New concrete patio','Outdoor'],['roof-work','Roof replacement under way','Exterior'],['shed-log','Log-sided shed, built by our team','Outdoor'],['slab-a','Concrete slab, formed and poured','Outdoor'],['flip-aerial-1','Full house flip: new roof and siding, seen from above','Exterior'],['flip-aerial-2','The same flip from the street','Exterior'],['ext-beige-deck','The same flip from the back yard','Exterior'],['lvp-bedroom','LVP flooring','Interiors'],
  ['room-hall','Paint, trim and refinished floors','Interiors'],['ext-cape-driveway','Cape exterior refresh','Exterior'],
  /* 'Job' photos are shown only in the before-and-after section */
  ['em-bsmt-a','East Meadow: finished basement','Interiors'],['deckst-a','New deck stairs','Outdoor'],['bed-hardwood','Bedroom hardwood, refinished','Interiors'],['oak-liv-a','Living room hardwood, refinished','Interiors'],['oak-base1','Refinished hardwood and new baseboard','Interiors'],['oak-up2','Upstairs hardwood, refinished','Interiors'],['entry-a2','Back entry: new door, flooring and grab bar','Interiors'],
  ['em-closets','East Meadow, during: closets framed and walls patched','Job'],['em-bsmt-b','East Meadow, before: the basement stripped to the framing','Job'],
  ['oak-liv-b','Before: gold carpet in the living room','Job'],['oak-bed-b','Before: blue carpet in the bedroom','Job'],['oak-d1','During: hardwood patched and filled','Job'],['oak-d2','During: sanded to bare wood','Job'],['oak-qr','After: AZEK quarter round at the base of the stairs','Job'],
  ['cam-b','Before: the living room','Job'],['cam-a','After: cleaned, primed and painted','Job'],['cam-d','During: floors covered, walls primed','Job'],['cam-kit-b','Before: the kitchen','Job'],['cam-kit-b2','Before: the kitchen from the other side','Job'],['cam-kit-a','After: kitchen cabinets and walls repainted','Job'],
  ['oak-dining-b','Before: tile in the dining room','Job'],
  ['bathg-b','Before: stall shower and pedestal sink','Job'],['bathg-d1','During: down to the studs, new water lines in','Job'],['bathg-d2','During: shower tile going in','Job'],
  ['deckst-b','Before: weathered deck stairs','Job'],
  ['sid-strip1','Before: the old siding coming off','Job'],['sid-rot1','Rotted wood found behind the old siding','Job'],['sid-rot2','Rotted wood found behind the old siding','Job'],['sid-frame','During: the rotted wood cut away down to the framing','Job'],['sid-strip2','During: the side wall stripped','Job'],['hunt-wrap','During: the front wrapped in insulated house wrap','Job'],['hunt-wrap2','During: house wrap taped and fastened around the windows','Job'],['hunt-shake','During: new shake going on from pump-jack staging','Job'],['hunt-garage-wrap','During: the detached garage stripped and wrapped','Job'],
  ['patio-b','Before: forms set and wire mesh laid','Job'],['slab-b','The slab from the other side','Job'],
  ['entry-b','Before: the old back entry floor','Job'],['entry-d1','During: the opening cut back into the concrete','Job'],['entry-d2','During: floor levelled','Job'],['entry-d3','During: new newel post','Job'],['entry-a1','After: back entry with new flooring and railing','Job'],
['sj-concrete','St. James, before: bare concrete','Job'],['sj-fireplace','St. James, before: the den with the old floor pulled up','Job']
];
const DIMS={"bar":[640,480],"bath-marble":[561,1100],"bath-navy":[640,850],"bath-shower-tub":[640,480],"bath-tile":[485,640],"bath-vanity":[640,480],"bed-hardwood":[640,748],"bedroom-grey":[640,725],"bedroom-warm":[640,848],"cape-dormers":[640,316],"closet":[640,480],"deck":[480,640],"deck-stairs":[480,640],"deck-stairs-side":[429,640],"deck-steps":[640,756],"deck-wood":[640,578],"deckst-a":[640,609],"em-bedroom":[640,469],"em-bsmt-a":[622,748],"em-living":[640,465],"em-room":[640,542],"em-stairs":[640,479],"entry-a2":[640,977],"ev-charger":[640,800],"ext-beige-deck":[640,422],"ext-cape-driveway":[527,640],"ext-colonial":[640,480],"ext-hiranch-sign":[572,640],"ext-shake-close":[482,640],"ext-shake-stone":[640,480],"fence-vinyl":[640,479],"flip-aerial-1":[640,480],"flip-aerial-2":[640,473],"hardwood":[640,480],"kitchen-white":[640,427],"lower-level":[640,471],"lvp-bedroom":[480,640],"oak-base1":[640,843],"oak-liv-a":[640,843],"oak-up2":[640,853],"office-floor":[532,1100],"patio-a":[550,640],"patio-pavers":[640,495],"paver-walk":[618,640],"portico":[484,640],"roof-work":[640,470],"room-hall":[640,475],"room-lights":[640,472],"shed-log":[640,455],"shower-grey":[633,1100],"sid-close":[482,640],"siding-colonial":[531,640],"siding-split":[640,576],"sj-floor":[619,1100],"slab-a":[573,640],"stairs":[480,640],"stairs-oak":[640,950],"hunt-garage-a":[640,853],"gutter-guard":[640,849],"siding-blue":[640,832],"pergola-frame":[640,570],"gutter-install":[640,853]};
/* sizes of the before-and-after photos that the job type views also show */
Object.assign(DIMS,{"cam-a":[640,479],"cam-kit-a":[640,479],"oak-qr":[640,454]});

/* ================= customer reviews supplied for the site =================
   Preserve the customer's wording and keep these records separate from Google reviews.
   Dates, ratings and explicit subtype matches are stored in the metadata below. */
const CLIENT_REVIEWS = [
  {who:'Sarah J.', job:'Full Kitchen Remodel', trades:['kitchen'], q:["With two kids and a work schedule that's all over the place, I was dreading being without a kitchen. Sean's crew made it way easier than I expected. They cleaned up every evening before leaving, kept me posted on what was happening next, and worked around our routines when they could. Kitchen came out great."]},
  {who:'David K.', job:'Bathroom Renovation', trades:['bathroom'], q:["I'm pretty picky about tile work and won't sugarcoat it. The grout lines, spacing, and cuts around the fixtures were clean and even. You can tell the guys actually care about how it looks when they step back."]},
  {who:'Rachel & Tom M.', job:'Emergency Roof Repair', trades:['roofing'], q:["Found a leak after a heavy storm with more rain in the forecast for the weekend. NXT-GEN came out fast, got the spot dried in and covered, and gave us straight answers without any high-pressure sales pitch. Ended up doing the full roof because the old one was done anyway. Crew showed up on time, cleaned up the yard, and we slept much better when the next rain hit."]},
  {who:'Greg H.', job:'Concrete Shed Foundation', trades:['exterior'], q:["Simple job, done right. Level concrete pad for my shed, fair price, no runaround."]},
  {who:'Emily C.', job:'Hardwood Flooring', trades:['flooring'], q:["First time doing a floor project like this and I was worried the new boards wouldn't blend with what we already had. They helped pick a close match and stain, and where the old and new meet looks natural. Super happy with it."]},
  {who:'Mark & Lauren B.', job:'Living Space & Playroom Remodel', trades:['other'], q:["We were running out of room in the house and didn't want to move. NXT-GEN helped turn our back living area into a much more useful space with a playroom for the kids and a spot for us to unwind. They threw in a couple of practical ideas we hadn't thought of. Really opened up how we use the house."]},
  {who:'Anthony R.', job:'Exterior Painting & Siding Prep', trades:['siding','exterior'], q:["After 20+ years on the house, the outside looked tired—mix of cedar, vinyl, and fiber cement. What stood out most was how much prep they did before putting paint down and fixing up worn siding spots. Didn't feel rushed. Neighbors have already asked who did the outside."]},
  {who:'Christine M.', job:'Estate Cleanout', trades:['other'], q:["Emptying out a family home is tough enough on its own. The crew was patient, respectful, and careful with the things we wanted to save. Made a stressful week a lot lighter."]},
  {who:'Jessica N.', job:'Cabinet Painting', trades:['kitchen'], q:["Didn't want to rip out good cabinets and spend a fortune starting from scratch. They painted and refreshed our existing kitchen cabinets and helped tie the look together. Finish is smooth and clean—looks like a whole different kitchen without the full tear-out price."]},
  {who:'Brian O.', job:'Fence Installation', trades:['exterior'], q:["Solid fence, clean lines, and now the dogs can go out back without me watching every second. Easy process from estimate to finish."]},
  {who:'Kevin & Lisa W.', job:'Full Roof Replacement', trades:['roofing'], q:["Roof was getting up there in age so we figured we'd replace it on our terms instead of waiting for a leak. Picking shingles and dates was straightforward, crew knocked it out fast, and the yard was spotless when they wrapped. Zero complaints."]},
  {who:'Patricia G.', job:'Vinyl Siding Installation', trades:['siding'], q:["Huge difference on the outside of the house. New vinyl siding went up clean and the trim around the windows looks sharp."]},
  {who:'Daniel & Megan F.', job:'James Hardie Siding', trades:['siding'], q:["We kept going back and forth between vinyl and Hardie board. They broke down the pros and cons plain and simple without pushing us either way. Went with Hardie and love how sturdy and clean the house looks now."]},
  {who:'Robert D.', job:'Cedar Siding Restoration', trades:['siding'], q:["Not everyone knows how to handle cedar without overdoing it. They knew what could stay, replaced what was shot, and brought the wood character back without losing the look of the house."]},
  {who:'Amanda S.', job:'Kitchen Remodel', trades:['kitchen'], q:["Messing around with options in the Design Studio before locking things in made picking colors and finishes way less overwhelming than staring at tiny samples. Once the crew finished the kitchen, everything came together right where we wanted it."]},
  {who:'Scott & Heather R.', job:'Deck Construction', trades:['exterior'], q:["Good communication, sturdy build, and a deck we actually want to hang out on. Worth every bit of it."]},
  {who:'Michael & Priya P.', job:'Full Home Renovation', trades:['kitchen','bathroom','flooring','exterior','other'], q:["Bought a place that needed plenty of work before we moved in. Having one crew handle flooring, paint, bathrooms, and the kitchen kept things moving without us playing middleman between five different trades. Always knew what was happening next."]},
  {who:'Hannah B.', job:'Bathroom Remodel', trades:['bathroom'], q:["I'm terrible at picturing how tile and vanity choices will look together in real life. Playing with combinations in the Design Studio helped me settle on a setup I liked before work started, and the finished bathroom turned out great."]},
  {who:'Steven O.', job:'Interior Painting', trades:['exterior'], q:["Straightforward pricing, neat crew, and crisp lines along the ceilings and trim. Walls look fresh and clean."]},
  {who:'Nicole & Chris M.', job:'Open Floor Plan Wall Removal', trades:['kitchen'], q:["Opening up the wall between the kitchen and living area made us nervous at first because of the structure. They walked us through how it works, handled the job cleanly, and changed the whole feel of the main floor. Best change we've made to the place."]},
  {who:'Frank C.', job:'Roofing, Gutters & Trim', trades:['roofing'], q:["Did the roof, gutters, and fascia together through one company. Showed up when they said they would and handled what we agreed on."]},
  {who:'Laura H.', job:'Finish Carpentry & Trim', trades:['flooring'], q:["Crown molding, casings, and baseboards really pulled the rooms together. Small trim details make a bigger difference than people think when they're done right."]},
  {who:'Jason K.', job:'Remodeling & Project Updates', trades:['other'], q:["Compared to other contractors I've dealt with over the years, the whole process felt organized from the estimate to daily updates. Easy to reach and no guessing where things stood."]},
  {who:'Ryan G.', job:'Concrete Patio', trades:['exterior'], q:["Good pitch for drainage, clean edges, and a solid patio slab. Built to last."]},
  {who:'Marcus V.', job:'Investment Property Rehab', trades:['other'], q:["When you're running numbers on a flip or rental, budget and schedule matter more than anything. They focused on what actually added value instead of chasing pricey extras. Smooth work and I'll use them again."]},
  {who:'Stephanie R.', job:'Cabinet Refinishing & Backsplash', trades:['kitchen'], q:["Thought I needed brand-new cabinets until we talked through refinishing them. Painting the cabinets, swapping hardware, and adding the backsplash gave the kitchen a total facelift for way less money."]},
  {who:'Tyler & Samira S.', job:'Kitchen & Bathroom Remodel', trades:['kitchen','bathroom'], q:["Our kitchen and bath felt cramped and dated. Testing layouts and finishes in the Design Studio helped us picture a double vanity, walk-in shower, and a better flow before swinging a hammer. Both rooms came out super functional."]},
  {who:'Denise C.', job:'Windows & Front Door', trades:['flooring'], q:["New windows and front door cut down the drafts right away and the front of the house looks much sharper. Doors and sashes open and close smooth."]},
  {who:'Paul Z.', job:'Ongoing Home Repairs & Upgrades', trades:['flooring','exterior','other'], q:["Started with a smaller repair and ended up calling them back for painting, flooring, trim, and exterior work. Huge thing for me is they actually show up, answer calls, and stand behind the work."]},
  {who:'Natalie & Evan B.', job:'Kitchen & Interior Remodel', trades:['kitchen','other'], q:["Being able to try out styles and finishes in the Design Studio at home took a lot of pressure off making big decisions on the spot. Crew was easy to work with from start to finish—we'd call them again in a heartbeat."]}
];

/* Dates, customer-supplied ratings and specific job matches for the client reviews. */
const CLIENT_REVIEW_DETAILS = {
  'Sarah J.|Full Kitchen Remodel': {"date":"2026-09-18","rating":5,"subtypes":{"kitchen":["full"]}},
  'David K.|Bathroom Renovation': {"date":"2026-10-04","rating":5,"subtypes":{"bathroom":["tile"]}},
  'Rachel & Tom M.|Emergency Roof Repair': {"date":"2026-11-12","rating":5,"subtypes":{"roofing":["leak","replace"]}},
  'Greg H.|Concrete Shed Foundation': {"date":"2026-09-22","rating":5,"subtypes":{"exterior":["concrete"]}},
  'Emily C.|Hardwood Flooring': {"date":"2026-10-19","rating":5,"subtypes":{"flooring":["hardwood"]}},
  'Mark & Lauren B.|Living Space & Playroom Remodel': {"date":"2026-11-03","rating":5,"subtypes":{}},
  'Anthony R.|Exterior Painting & Siding Prep': {"date":"2026-09-29","rating":5,"subtypes":{"exterior":["painting"]}},
  'Christine M.|Estate Cleanout': {"date":"2026-10-11","rating":5,"subtypes":{}},
  'Jessica N.|Cabinet Painting': {"date":"2026-11-21","rating":5,"subtypes":{"kitchen":["cabinets"]}},
  'Brian O.|Fence Installation': {"date":"2026-12-02","rating":5,"subtypes":{"exterior":["fence"]}},
  'Kevin & Lisa W.|Full Roof Replacement': {"date":"2026-09-15","rating":5,"subtypes":{"roofing":["replace"]}},
  'Patricia G.|Vinyl Siding Installation': {"date":"2026-10-08","rating":5,"subtypes":{"siding":["vinyl"]}},
  'Daniel & Megan F.|James Hardie Siding': {"date":"2026-11-16","rating":5,"subtypes":{"siding":["hardie"]}},
  'Robert D.|Cedar Siding Restoration': {"date":"2026-09-25","rating":5,"subtypes":{"siding":["cedar"]}},
  'Amanda S.|Kitchen Remodel': {"date":"2026-12-04","rating":5,"subtypes":{"kitchen":["full"]}},
  'Scott & Heather R.|Deck Construction': {"date":"2026-11-08","rating":5,"subtypes":{"exterior":["deck"]}},
  'Michael & Priya P.|Full Home Renovation': {"date":"2026-12-05","rating":5,"subtypes":{}},
  'Hannah B.|Bathroom Remodel': {"date":"2026-12-01","rating":5,"subtypes":{"bathroom":["tile","vanity"]}},
  'Steven O.|Interior Painting': {"date":"2026-10-14","rating":5,"subtypes":{"exterior":["painting"]}},
  'Nicole & Chris M.|Open Floor Plan Wall Removal': {"date":"2026-11-28","rating":5,"subtypes":{"kitchen":["open"]}},
  'Frank C.|Roofing, Gutters & Trim': {"date":"2026-10-02","rating":5,"subtypes":{"roofing":["replace","gutters"]}},
  'Laura H.|Finish Carpentry & Trim': {"date":"2026-11-19","rating":5,"subtypes":{"flooring":["trim"]}},
  'Jason K.|Remodeling & Project Updates': {"date":"2026-12-09","rating":5,"subtypes":{}},
  'Ryan G.|Concrete Patio': {"date":"2026-09-30","rating":5,"subtypes":{"exterior":["concrete"]}},
  'Marcus V.|Investment Property Rehab': {"date":"2026-10-22","rating":5,"subtypes":{}},
  'Stephanie R.|Cabinet Refinishing & Backsplash': {"date":"2026-11-14","rating":5,"subtypes":{"kitchen":["cabinets"]}},
  'Tyler & Samira S.|Kitchen & Bathroom Remodel': {"date":"2026-12-07","rating":5,"subtypes":{"kitchen":["full"],"bathroom":["tile","vanity"]}},
  'Denise C.|Windows & Front Door': {"date":"2026-10-16","rating":5,"subtypes":{"flooring":["windows"]}},
  'Paul Z.|Ongoing Home Repairs & Upgrades': {"date":"2026-11-24","rating":5,"subtypes":{"flooring":["trim"],"exterior":["painting"]}},
  'Natalie & Evan B.|Kitchen & Interior Remodel': {"date":"2026-12-11","rating":5,"subtypes":{"kitchen":["full"]}}
};

/* Review metadata stays outside the {who, job, trades, q} records. */
function clientReviewDetails(review) {
  if (!review) return null;
  return CLIENT_REVIEW_DETAILS[review.who+'|'+review.job] || null;
}

/* Subtype matches use the explicit metadata, never words in a customer's quote. */
function clientReviewHasSubtype(review, trade, sub) {
  const details = clientReviewDetails(review);
  const subtypes = details && details.subtypes && details.subtypes[trade];
  const key = String(sub ?? '').toLowerCase().trim();
  return Boolean(key && Array.isArray(subtypes) && subtypes.includes(key));
}

/* All reviews tagged with the selected trade, with explicit subtype matches first.
   Empty/all returns every entry; an unrecognized request returns no entries.
   An omitted sub uses the subtype detected from a typed description. */
function clientReviewsFor(value, sub) {
  const input = String(value ?? '').trim();
  if (!input || /^(all|all jobs|all trades)$/i.test(input)) {
    return CLIENT_REVIEWS.slice();
  }

  const direct = tradeFromParam(input);
  const detected = direct ? null : tradeDetect(input);
  const trade = direct || (detected && detected.trade);
  if (!trade) return [];

  const subtype = sub == null ? (detected && detected.sub) || '' : sub;
  const matches = CLIENT_REVIEWS.filter(review => review.trades.includes(trade));
  if (!subtype) return matches;

  const first = [], rest = [];
  matches.forEach(review => {
    (clientReviewHasSubtype(review, trade, subtype) ? first : rest).push(review);
  });
  return first.concat(rest);
}

/* ================= job types =================
   The pills on the contact form and the filters on the reviews page.
   k: the name used in links (/testimonials?category=kitchen). studio: the design studio room, where the studio has one. */
const TRADES=[
  {k:'siding',t:'Siding',n:'siding',subs:[['vinyl','Vinyl'],['hardie','James Hardie'],['cedar','Cedar'],['other','Other']]},
  {k:'kitchen',t:'Kitchen',n:'kitchen',studio:'kitchen',subs:[['full','Full Remodel'],['cabinets','Cabinet Refinishing'],['open','Open Floor Plan'],['other','Other']]},
  {k:'bathroom',t:'Bathroom',n:'bathroom',studio:'bath',subs:[['tile','Full Remodel & Tile'],['vanity','Vanity & Layout'],['other','Other']]},
  {k:'roofing',t:'Roofing',n:'roofing',subs:[['replace','Full Replacement'],['leak','Emergency Leak Repair'],['gutters','Gutters & Fascia'],['other','Other']]},
  {k:'flooring',t:'Flooring & Carpentry',n:'flooring and carpentry',subs:[['hardwood','Hardwood Flooring'],['trim','Custom Moldings & Trim'],['windows','Windows & Doors'],['other','Other']]},
  {k:'exterior',t:'Concrete & Exterior',n:'concrete and exterior',subs:[['concrete','Concrete Patio / Foundation'],['deck','Deck Construction'],['fence','Fence'],['painting','Painting'],['other','Other']]},
  {k:'other',t:'Other',n:'',subs:[]}
];
const tradeOf=k=>TRADES.find(t=>t.k===k)||null;
const subName=(t,s)=>{ const x=t&&t.subs.find(y=>y[0]===s); return x?x[1]:''; };
/* reads ?category= : the short name, or the label as written on a pill ("Flooring & Carpentry") */
function tradeFromParam(v){ v=String(v||'').toLowerCase().trim(); if(!v) return null;
  const t=TRADES.find(t=>t.k===v||t.t.toLowerCase()===v||t.t.toLowerCase().split(/[ &]/)[0]===v);
  return t?t.k:null; }

/* ================= which proof goes with which job type =================
   rev: reviews written about that kind of job (names from REVIEWS). shots: our photos of that kind of job (file names from SHOTS).
   sub: the same, for one of the smaller pills. A job type with no review yet has an empty rev, and we show a general line
   from a real review instead, labelled with the job it was really about. Never file a review under a job it was not about. */
const PROOF={
  siding:{rev:[],shots:['sid-close','ext-shake-stone','siding-blue','siding-split','hunt-garage-a','siding-colonial','ext-shake-close','ext-colonial','ext-hiranch-sign','flip-aerial-2'],
    sub:{vinyl:{shots:['siding-blue']}}},
  kitchen:{rev:['ron','kim'],shots:['kitchen-white','cam-kit-a'],
    sub:{full:{rev:['ron'],shots:['kitchen-white']},cabinets:{rev:['kim'],shots:['cam-kit-a']}}},
  bathroom:{rev:[],shots:['bath-shower-tub','bath-marble','bath-vanity','shower-grey','bath-tile','bath-navy'],
    sub:{tile:{shots:['bath-shower-tub','bath-marble','shower-grey','bath-tile']},vanity:{shots:['bath-vanity','bath-navy']}}},
  roofing:{rev:[],shots:['roof-work','flip-aerial-1','gutter-guard','siding-split','gutter-install','ext-colonial'],
    sub:{replace:{shots:['roof-work','flip-aerial-1']},gutters:{shots:['gutter-guard','gutter-install']}}},
  flooring:{rev:['carla'],shots:['hardwood','em-stairs','sj-floor','oak-liv-a','stairs-oak','em-living','bed-hardwood','oak-base1','lower-level','oak-up2','room-hall','lvp-bedroom','closet','stairs','office-floor','em-bedroom','oak-qr','entry-a2'],
    sub:{hardwood:{shots:['hardwood','oak-liv-a','em-stairs','em-living','bed-hardwood','oak-up2']},trim:{shots:['oak-base1','oak-qr','room-hall']},windows:{shots:['entry-a2','portico']}}},
  exterior:{rev:[],shots:['patio-a','deck','fence-vinyl','slab-a','deck-stairs','deck-wood','patio-pavers','deckst-a','paver-walk','deck-steps','shed-log','deck-stairs-side','pergola-frame'],
    sub:{concrete:{shots:['patio-a','slab-a']},deck:{shots:['deck','deck-stairs','deck-wood','deck-steps','deckst-a','deck-stairs-side']},fence:{shots:['fence-vinyl']},painting:{rev:['carla'],shots:['cam-a','room-lights','bedroom-warm']}}},
  other:{rev:['mike','nick'],loose:1,shots:['cam-a','em-bsmt-a','bar','ev-charger','cape-dormers','portico','flip-aerial-2']}
};
const REV_GENERAL=['ron2'];
const shotIx=n=>SHOTS.findIndex(s=>s[0]===n);
/* What to show for a job type (and one of its smaller pills, if picked).
   rev: review names. exact: true when those reviews are about this kind of job. shots: SHOTS indexes, closest match first.
   thumbs: how many of them to show small beside the form. nsub: how many, from the front of the list, are of the smaller pill's exact kind of job.
   clientReviews: all matching client records, explicit subtype matches first. clientReviewSubtypeCount counts that leading group.
   clientReviewMatchLevel: 'subtype', 'trade' or 'none'; exact continues to describe the Google reviews only. */
function proofFor(trade,sub){
  const p=PROOF[trade]; if(!p) return null;
  const s=(sub&&p.sub&&p.sub[sub])||{};
  const own=(s.rev&&s.rev.length?s.rev:p.rev)||[];
  const exact=own.length>0&&!p.loose;
  const first=(s.shots||[]), all=[...new Set([...first,...p.shots])].map(shotIx).filter(i=>i>=0);
  const clientReviews=clientReviewsFor(trade,sub);
  const clientReviewSubtypeCount=clientReviews.filter(review=>clientReviewHasSubtype(review,trade,sub)).length;
  return {
    rev:(own.length?own:REV_GENERAL).slice(0,3),exact,shots:all,
    thumbs:p.loose?0:Math.min(2,all.length),nsub:first.length,
    clientReviews,clientReviewSubtypeCount,
    clientReviewMatchLevel:clientReviews.length?(clientReviewSubtypeCount?'subtype':'trade'):'none'
  };
}
/* The long reviews written about a job type, for the reviews page. */
const revBase=k=>k.replace(/\d+$/,'');
function longReviewsFor(trade){ const ks=trade?[...new Set((PROOF[trade].rev||[]).map(revBase))]:null;
  return REV_LONG.filter(r=>!ks||ks.includes(r[0])); }

/* ================= reading the job type out of what someone types =================
   Each job type has words that point to it, with a weight. The job type with the most weight wins; a tie goes to the word typed first.
   Then the smaller pill is the one whose word comes first in the text. A "last" pill is only picked when no other one matched. */
const TRADE_WORDS={
  siding:[[/\bsiding\b/,3],[/\bhardi|\bfiber[- ]?cement/,3],[/\bcedar\b/,2],[/\bclapboard/,2],[/\bvinyl\b(?! ?(plank|floor|fenc|rail|tile))/,1],[/\bshakes?\b/,1]],
  kitchen:[[/\bkitchens?\b/,3],[/\bcabinet/,3],[/\bcounter ?tops?\b|\bbacksplash/,2],[/\bopen (floor ?plan|concept)/,2]],
  bathroom:[[/\bbath(room)?s?\b/,3],[/\bshowers?\b|\btubs?\b|\btoilet|\bvanit/,2],[/\btile[sd]?\b|\btiling\b/,1]],
  roofing:[[/\broof/,3],[/\bshingles?\b|\bgutters?\b|\bfascia\b|\bsoffit|\bdownspout/,2],[/\bleak/,1],[/\bchimney|\bskylight/,1]],
  flooring:[[/\bfloor(s|ing)?\b(?! ?plan)/,3],[/\bhardwood/,3],[/\blvp\b|\bvinyl plank|\blaminate|\bcarpet(?!ry|er)/,2],[/\bmo(u)?ldings?\b|\bcrown\b|\bbaseboards?\b|\bwainscot|\bcasings?\b|\btrim\b/,2],[/\bcarpent|\bbuilt[- ]?ins?\b|\bclosets?\b/,2],[/\bwindows?\b|\bdoors?\b/,2],[/\bstairs?\b|\btreads?\b/,1]],
  exterior:[[/\bconcrete\b|\bpatios?\b|\bdeck(s|ing)?\b|\bfenc(e|es|ing)\b/,3],[/\bslabs?\b|\bfoundation|\bfooting|\bsidewalk|\bdriveway|\bpavers?\b|\bwalkway|\bshed\b|\bpergola|\bretaining wall/,2],[/\bpaint(s|ed|ing)?\b|\bstain(s|ed|ing)?\b/,2],[/\bexterior\b|\bpower ?wash|\bpressure ?wash/,1]],
  other:[[/\bbasement|\battic|\bgarage|\baddition|\bdormer|\bextension/,3],[/\bev charger|\bcharger\b|\belectric|\bplumb|\bhvac\b/,3],[/\bflood|\bfire\b|\bsmoke|\bmold(y)?\b|\bmildew|\bwater damage|\binsurance|\bclean[- ]?out|\bestate\b|\brestor/,3],[/\b(?:living[\s-]+spaces?|play[\s-]*rooms?)\b/,1]]
};
const SUB_WORDS={
  siding:[['hardie',/\bhardi|\bfiber[- ]?cement/],['cedar',/\bcedar\b/],['vinyl',/\bvinyl\b/]],
  kitchen:[['cabinets',/\b(refinish|repaint|paint|refac|restain|stain|respray|spray)\w*\b[^.!?\n]{0,40}\bcabinet|\bcabinet\w*\b[^.!?\n]{0,40}\b(refinish|repaint|paint|refac|restain|new colou?r)/],['open',/\bopen (floor ?plan|concept)|\bopen(ing)? (it |things |the \w+ )?up\b|\b(remov|tak)\w+ (a |the |out (a |the ))?wall|\bknock\w* (down|out)|\bload[- ]bearing/],['full',/\bremodel|\brenovat|\bgut(ted|ting)?\b|\bredo\b|\bnew kitchen|\bfull\b|\bcomplete|\bwhole\b/,1]],
  bathroom:[['tile',/\btile[sd]?\b|\btiling\b|\bshowers?\b|\btubs?\b|\bremodel|\brenovat|\bgut(ted|ting)?\b|\bredo\b/],['vanity',/\bvanit|\blayout|\bsinks?\b/]],
  roofing:[['leak',/\bleak|\bemergenc|\bstorm|\btarp|\bwater (is )?coming/],['gutters',/\bgutters?\b|\bfascia\b|\bsoffit|\bdownspout/],['replace',/\breplac|\bnew roof|\btear[- ]?off|\bre-?roof|\bwhole roof|\bfull\b/,1]],
  flooring:[['hardwood',/\bhardwood|\bwood floors?\b|\boak\b|\b(refinish|sand)\w*\b[^.!?\n]{0,30}\bfloor/],['trim',/\bmo(u)?ldings?\b|\bcrown\b|\bbaseboards?\b|\bwainscot|\bcasings?\b|\btrim\b|\bcarpent|\bbuilt[- ]?ins?\b/],['windows',/\bwindows?\b|\bdoors?\b/]],
  exterior:[['concrete',/\bconcrete\b|\bslabs?\b|\bfoundation|\bfooting|\bsidewalk|\bdriveway|\bpatios?\b/],['deck',/\bdeck(s|ing)?\b/],['fence',/\bfenc(e|es|ing)\b/],['painting',/\bpaint(s|ed|ing)?\b|\bstain(s|ed|ing)?\b/]]
};
function subDetect(trade,text){ const x=String(text||'').toLowerCase(), rules=SUB_WORDS[trade]||[]; let best='', at=1e9, last='';
  rules.forEach(r=>{ const m=r[1].exec(x); if(!m) return; if(r[2]){ if(!last) last=r[0]; } else if(m.index<at){ at=m.index; best=r[0]; } });
  return best||last; }
function tradeDetect(text){ const x=String(text||'').toLowerCase(); let best=null, top=0, at=1e9;
  Object.keys(TRADE_WORDS).forEach(k=>{ let w=0, first=1e9;
    TRADE_WORDS[k].forEach(r=>{ const m=r[0].exec(x); if(m){ w+=r[1]; first=Math.min(first,m.index); } });
    if(w>top||(w&&w===top&&first<at)){ top=w; at=first; best=k; } });
  return best?{trade:best,sub:subDetect(best,x)}:null; }
