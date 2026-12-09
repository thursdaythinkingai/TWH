/* The Weekend House: site settings.
   This is the ONE place the booking link lives. Every "Check dates" and
   "Check availability" button on the site points to /book, and /book reads
   this file.

   When the booking site is ready:
     1. check bookingUrl below is the right address,
     2. change bookingLive from false to true,
     3. commit and push. That is all.

   While bookingLive is false, booking buttons open the Companion so guests
   can still send a booking enquiry. */
window.TWH_CONFIG = {
  bookingUrl: "https://book.theweekendhouse.co.uk",
  bookingLive: false
};
