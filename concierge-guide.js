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

   There are two lists below: BRIGHTON and WEYMOUTH (The Old Post Office).
   Last refreshed: Brighton June 2026, Weymouth December 2026.  Suggested cadence: review monthly.
   ========================================================================== */

const BRIGHTON = {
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


const WEYMOUTH = {
  intro:
    "The Old Post Office keeps a little black book of places worth a guest's weekend: " +
    "most of them a short walk down the Chapelhay steps to the harbour, a few worth a short drive.",

  categories: [
    {
      id: "eat",
      label: "Where to eat",
      places: [
        { name: "Catch at the Old Fish Market", area: "Custom House Quay, the harbour", why: "Sustainable seafood from chef Mike Naidoo, served above the old fish market with the day boats landing below.", booking: "Book direct on their website, well ahead for a weekend dinner." },
        { name: "Crab House Café", area: "Ferrymans Way, on the Fleet towards Portland", why: "Oysters from their own beds and the day's catch, in a relaxed shack on the edge of the Fleet lagoon.", booking: "Book ahead; a short drive or taxi from the house." },
        { name: "Les Enfants Terribles", area: "Weymouth town", why: "A French bistro for a long, unhurried dinner when you want something other than fish.", booking: "Book ahead for weekend evenings." },
        { name: "Billy Winters Bar & Diner", area: "Ferry Bridge Boatyard, Wyke Regis", why: "Easy waterside food by Chesil and the Fleet; good on the way back from Portland.", booking: "Check their opening times; walk-ins often fine for lunch." },
        { name: "Rice and Sail", area: "The harbour", why: "Vietnamese and Thai cooking on the waterfront, for a lighter night off the fish and chips.", booking: "Book ahead at weekends." }
      ]
    },
    {
      id: "drink",
      label: "Pubs & bars",
      places: [
        { name: "The Ship Inn", area: "Custom House Quay, the harbour", why: "The harbour pub: a proper bar downstairs and views over the moorings upstairs.", booking: "Walk in for a drink; book if you want to eat." },
        { name: "The Nothe Tavern", area: "Barrack Road, by Nothe Gardens", why: "A local's pub tucked by the gardens, with a terrace looking over the harbour; a short walk from the house.", booking: "Walk-in." },
        { name: "The Red Lion", area: "Hope Square, across the harbour", why: "A characterful old pub on Hope Square, good for an early pint before dinner on the quay.", booking: "Walk-in." },
        { name: "The Nook Cocktail Club", area: "The Esplanade, seafront", why: "Considered cocktails on the Georgian seafront, the place for a nightcap.", booking: "Walk-in; book a table on busy weekend nights." }
      ]
    },
    {
      id: "coffee",
      label: "Coffee & breakfast",
      places: [
        { name: "Custom House Café", area: "The harbour", why: "Breakfast with a harbour view, and dogs are welcome.", booking: "Walk-in. Go early at weekends." },
        { name: "Top Cat Café", area: "The seafront", why: "Good coffee and cake after a beach walk, with a dog-friendly welcome.", booking: "Walk-in." },
        { name: "Suttons Coffee Shop", area: "Town centre", why: "Family-run and properly local; opens early for a full breakfast.", booking: "Walk-in; gets busy quickly." }
      ]
    },
    {
      id: "outdoors",
      label: "Walks & the coast",
      places: [
        { name: "Nothe Fort and Nothe Gardens", area: "The headland, ten minutes from the house", why: "A Victorian sea fort with views to Portland; the wooded gardens around it are free.", booking: "Gardens free. Check the fort's own site for opening days, especially in winter." },
        { name: "The Rodwell Trail to Sandsfoot Castle", area: "Starts near the harbour", why: "A level old railway line to a ruined Tudor castle above the water. The best free walk in town, and good for a dog.", booking: "No booking." },
        { name: "Portland Bill", area: "Isle of Portland, about 20 minutes' drive", why: "Lighthouse, limestone ledges and big sea. An hour here changes the weekend.", booking: "No booking; pay-and-display parking." },
        { name: "Chesil Beach and the Fleet", area: "Towards Portland", why: "Eighteen miles of shingle and a quiet lagoon behind it; walk the edge of the Fleet.", booking: "No booking." },
        { name: "Durdle Door and Lulworth Cove", area: "About 25 minutes' drive east", why: "The famous arch, best early or at golden hour, walked over from Lulworth.", booking: "Go early to beat the car parks; check dog rules on the beaches." },
        { name: "RSPB Radipole Lake", area: "Town centre, by the station", why: "A quiet reedbed reserve in the middle of town, good for an hour's slow walk.", booking: "Free; check the RSPB site for path and visitor centre times." }
      ]
    },
    {
      id: "culture",
      label: "Culture & evenings",
      places: [
        { name: "Weymouth Pavilion", area: "End of the Esplanade, by the ferry terminal", why: "The town's theatre for comedy, music and touring shows.", booking: "See what's on and book on the theatre's own site." },
        { name: "A coastal boat trip", area: "From the harbour", why: "The Jurassic Coast is best seen from the water, and most trips take a dog.", booking: "Book with the operators on the quay; trips depend on season and weather." }
      ]
    }
  ]
};

const GUIDES = { brighton: BRIGHTON, weymouth: WEYMOUTH };

// Kept for anything that still reads the old single guide.
export const GUIDE = BRIGHTON;

/* Renders the guide into plain text the concierge reads as its instruction.
   You should not need to touch this. */
export function guideText(house) {
  const GUIDE = GUIDES[house] || BRIGHTON;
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
