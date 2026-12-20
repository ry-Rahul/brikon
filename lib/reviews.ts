// Google reviews shown on the home page ("What our customers say").
//
// Copy reviews from your Google Business Profile exactly as written: never write or change them yourself.
// When a new review comes in, add it to the top of `reviews` and update `rating` and `count`.

export type Review = {
  author: string;
  rating: number; // 1–5
  date: string; // YYYY-MM-DD, when it was posted
  /** The written review, word for word. Leave out when the customer only gave stars. */
  text?: string;
};

/** Your Google listing, "BRIKON Home Painting Service": opens the business profile with all reviews. */
const LISTING_URL = "https://share.google/RPXyrQ1wLEyNlc8Sf";

export const GOOGLE_REVIEWS = {
  /** Overall score and number of reviews, as shown on Google */
  rating: 4.8,
  count: 5,
  readUrl: LISTING_URL,
  /**
   * Where "Write a review" goes. For a link that opens Google's review box directly, open your
   * Business Profile on Google → "Ask for reviews" (or "Get more reviews"), copy the link
   * (it looks like https://g.page/r/XXXX/review) and paste it here.
   */
  writeUrl: LISTING_URL,
  reviews: [
    {
      author: "Rahul yadav",
      rating: 4,
      date: "2026-12-20",
      text: "breat work by Brikon Neat, on time and hassle-free. Our home looks brand new Highly recommend.",
    },
    { author: "Bantu gupta", rating: 5, date: "2026-10-22" },
    { author: "Jasvinder Jasvinder (Jassi)", rating: 5, date: "2026-10-22" },
    { author: "Nitin Sharma", rating: 5, date: "2026-10-22" },
    { author: "Ashwaneet Shakya", rating: 5, date: "2026-10-22" },
  ] satisfies Review[] as Review[],
};
