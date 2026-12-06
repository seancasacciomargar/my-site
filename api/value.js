// api/value.js
// This file runs ON A SERVER, never in the visitor's browser.
// That's the whole point: it keeps your secret RentCast key hidden.
// On Vercel, any file inside an "api" folder automatically becomes a live URL:
//   https://yourdomain.com/api/value?address=...

import { blocked } from "./_guard.js";

export default async function handler(req, res) {
  const address = (req.query.address || "").toString().trim();
  // Must look like a street address (has a house number and a few words).
  // Blocks empty and junk requests before they can spend a RentCast request.
  if (address.length < 10 || address.length > 200 || !/[0-9]/.test(address) || !/[a-z]{3,}/i.test(address)) {
    return res.status(400).json({ error: "Enter a full street address" });
  }

  if (await blocked(req, res, "rentcast")) return;

  try {
    // Calls RentCast's AVM value endpoint. Your key is read from a SECRET
    // environment variable you set in Vercel (RENTCAST_API_KEY) — it is
    // never written in this file and never sent to the browser.
    const url =
      "https://api.rentcast.io/v1/avm/value?address=" +
      encodeURIComponent(address);

    const apiResponse = await fetch(url, {
      headers: {
        "X-Api-Key": process.env.RENTCAST_API_KEY,
        Accept: "application/json",
      },
    });

    if (!apiResponse.ok) {
      return res
        .status(apiResponse.status)
        .json({ error: "Valuation lookup failed" });
    }

    const data = await apiResponse.json();

    // Cache each address's result at the edge for 30 days, so the same
    // address looked up again (by anyone) costs no RentCast request.
    res.setHeader("Cache-Control", "s-maxage=2592000, stale-while-revalidate=86400");

    // Basic facts about the home itself, when RentCast has them, so the page can
    // show the visitor their own house and pick the right local sales data.
    const s = data.subjectProperty || {};
    const subject = {
      address: s.formattedAddress || null,
      city: s.city || null,
      zip: s.zipCode || null,
      county: s.county || null,
      beds: s.bedrooms ?? null,
      baths: s.bathrooms ?? null,
      sqft: s.squareFootage ?? null,
      year: s.yearBuilt ?? null,
    };

    // Send back only what the page needs.
    return res.status(200).json({
      price: data.price,
      priceRangeLow: data.priceRangeLow,
      priceRangeHigh: data.priceRangeHigh,
      subject,
      comparables: data.comparables || [],
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
}
