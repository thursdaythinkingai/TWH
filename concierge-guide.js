/* =============================================================================
   THE WEEKEND HOUSE — CONCIERGE LITTLE BLACK BOOK
   -----------------------------------------------------------------------------
   This is the only file you need to edit to keep the concierge's
   recommendations current. No code knowledge required.

   • Each category below is a list of places.
   • For every place, fill in four short fields:
       name    — what it's called
       area    — the neighbourhood (so the concierge can place it)
       why     — one line on what makes it worth it (keep it human, no fluff)
       booking — the practical how & when to book DIRECT
                 e.g. "Book online about a week ahead for a weekend table",
                      "Walk-ins only — go before 12.30 at weekends",
                      "Tickets on the venue's own site"
   • To add a place: copy a { ... } block and edit it.
   • To remove one: delete its { ... } block (mind the commas).
   • To retire a whole category: leave its list empty [].

   Last refreshed: June 2026.  Suggested cadence: review monthly.
   ========================================================================== */

export const GUIDE = {
  intro:
    "The house keeps a little black book of places worth a guest's weekend — " +
    "checked, current, and walkable or a short hop from the door in central Brighton.",

  categories: [
    {
      id: "eat",
      label: "Where to eat",
      places: [
        { name: "Murmur", area: "Seafront arches", why: "Modern British cooking with the sea right outside the window — Michael Bremner's relaxed seafront room.", booking: "Book online about a week ahead for a weekend dinner." },
        { name: "64 Degrees", area: "The Lanes", why: "Small plates from an open kitchen, a few counter seats over the pass — Brighton's most exciting cooking.", booking: "Book ahead; a few counter seats are kept back for walk-ins early in the evening." },
        { name: "Terre à Terre", area: "East Street, by the Lanes", why: "The landmark vegetarian dining room — inventive, generous, a Brighton institution for good reason.", booking: "Book a few days ahead, especially for Saturday." },
        { name: "Burnt Orange", area: "Middle Street, the Lanes", why: "Sharing plates over fire and proper cocktails — easy, sociable, good for a group.", booking: "Book online; weekends fill fast." },
        { name: "Wild Flor", area: "Hove", why: "A neighbourhood bistro doing seasonal small-producer cooking with a lovely, low-intervention wine list.", booking: "Book ahead — it's small and locals keep it full." },
        { name: "Baqueano", area: "Hove", why: "Argentinian steaks and a wine list someone has clearly agonised over — the special-occasion choice.", booking: "Book ahead for dinner; worth the short hop to Hove." },
        { name: "The Salt Room", area: "Seafront", why: "Seafront seafood with a view of the West Pier — polished without being stuffy.", booking: "Book online a week ahead for a window table at sunset." }
      ]
    },
    {
      id: "drink",
      label: "Bars, pubs & wine",
      places: [
        { name: "Plateau", area: "The Lanes", why: "French-leaning natural wine bar and kitchen — buzzy, low-lit, the city's wine-lovers' corner.", booking: "Walk-ins welcome early; book a table for after 8pm." },
        { name: "Ten Green Bottles", area: "Jubilee Street, North Laine", why: "Half wine bar, half bottle shop — tell them what you like and a price, they'll pour something excellent.", booking: "Walk-in. Works at 5pm or 10pm." },
        { name: "The Plotting Parlour", area: "Kemptown", why: "An intimate speakeasy doing serious, inventive cocktails — date-night territory.", booking: "Tiny, so book ahead for the evening." },
        { name: "The Basketmakers Arms", area: "North Laine", why: "A proper old Brighton pub — real ales, a deep whisky shelf, notes tucked in old tobacco tins.", booking: "No bookings — just turn up." },
        { name: "Black Dove", area: "Kemptown", why: "Laid-back, candlelit, quirky — quality cocktails upstairs, DJs in the basement later.", booking: "Walk-in; gets busy late on weekends." }
      ]
    },
    {
      id: "coffee",
      label: "Coffee & breakfast",
      places: [
        { name: "Starfish & Coffee", area: "Queens Park", why: "Routinely voted the city's best breakfast — brunch, homemade cakes, excellent coffee, by the park.", booking: "Walk-in. Go before 10am at weekends or expect a wait." },
        { name: "Marwood", area: "The Lanes", why: "A gloriously eccentric independent café right in the centre — strong coffee, no airs.", booking: "Walk-in." },
        { name: "Small Batch", area: "Several (Norfolk Square, Jubilee Street)", why: "Brighton's own roaster — dependable flat whites wherever you find one.", booking: "Walk-in." },
        { name: "Twin Pines", area: "Kemptown", why: "Serious about coffee and nothing else — the connoisseur's stop.", booking: "Walk-in; small, weekend hours are short." },
        { name: "Pelicano", area: "North Laine", why: "Specialty coffee and pastries on a pretty Laine corner — good for a slow start.", booking: "Walk-in." }
      ]
    },
    {
      id: "culture",
      label: "Culture",
      places: [
        { name: "The Royal Pavilion", area: "Central, by the Lanes", why: "George IV's wild seaside palace — two minutes from the house and unlike anything else in Britain.", booking: "Book timed tickets online to skip the queue, especially at weekends." },
        { name: "Brighton Museum & Art Gallery", area: "Pavilion Gardens", why: "A characterful local museum next to the Pavilion — easy to fold into a morning.", booking: "Walk-in; tickets also on the door." },
        { name: "Fabrica", area: "The Lanes", why: "Big, ambitious contemporary art installed in a deconsecrated chapel — free and quietly brilliant.", booking: "Free, walk-in. Check it's open between shows." },
        { name: "Brighton Dome", area: "Central", why: "The city's main concert hall — music, dance and spoken word in a beautiful room.", booking: "See what's on and book online." },
        { name: "Theatre Royal Brighton", area: "New Road", why: "A lovely Victorian theatre for a pre-dinner show.", booking: "Book online; New Road is full of pre-show tables." }
      ]
    },
    {
      id: "nightlife",
      label: "Nightlife & live music",
      places: [
        { name: "Concorde 2", area: "Madeira Drive, seafront", why: "The legendary seafront venue — touring bands early, club nights late, right on the water.", booking: "Buy gig tickets online in advance — shows sell out." },
        { name: "Chalk", area: "Central", why: "A proper big-room venue for live acts and club nights a few minutes from the house.", booking: "Tickets on the venue's own site." },
        { name: "Patterns", area: "Marine Parade, seafront", why: "Two floors of DJs with a sea-view terrace — the late one for a proper night.", booking: "Tickets online for club nights; terrace is walk-in earlier." },
        { name: "The Hope & Ruin", area: "Queens Road", why: "Grassroots indie venue above a brilliant pub — where you catch a band before everyone else does.", booking: "Tickets online or on the door." },
        { name: "Green Door Store", area: "Under the station", why: "Free and ticketed gigs in the railway arches, open late — gritty in the best way.", booking: "Door or online; runs late." }
      ]
    }
  ]
};

/* Renders the guide into plain text the concierge reads as its instruction.
   You should not need to touch this. */
export function guideText() {
  const lines = [];
  lines.push("THE HOUSE LITTLE BLACK BOOK — current picks. Recommend these specific places by name, and say in a line why each is worth it.");
  lines.push("");
  GUIDE.categories.forEach(function (cat) {
    if (!cat.places || !cat.places.length) return;
    lines.push(cat.label.toUpperCase());
    cat.places.forEach(function (p) {
      lines.push("- " + p.name + " (" + p.area + ") — " + p.why + " Booking: " + p.booking);
    });
    lines.push("");
  });
  lines.push("How to use this: when a guest wants a table, a drink, coffee, culture or a night out, recommend specific places from this list by name. Always tell them to book direct and give the practical how and when shown above. Never offer to book on their behalf, and never invent a place — if nothing here fits, say so plainly and point them to the right area instead.");
  return lines.join("\n");
}
