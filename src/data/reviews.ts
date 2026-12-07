// Google Business Profile reviews, rendered natively in the site's own styling
// rather than through Google's widget (slow, unstyleable, and a third-party
// script on an otherwise zero-JS page).
//
// Transcribed by hand from the profile on 2026-07-30. See CONTENT-NEEDED.md for
// why these are typed rather than fetched (short version: scraping breaks
// Google's ToS, and the Places API caps at 5 reviews and forbids caching them
// beyond 30 days, which a static site cannot honour).
//
// RULES WHEN ADDING MORE:
//   1. Never edit the wording. Not spelling, not grammar, not capitalisation of
//      names. Trim a long one with " …" but do not paraphrase. It stops being a
//      testimonial the moment it is rewritten.
//   2. `aggregate` must match the profile exactly. An invented AggregateRating
//      is a structured-data violation, and the rating must be visible on the
//      page carrying the schema to be eligible at all.
//
// ON DATES: Google only exposes RELATIVE dates publicly ("3 months ago"), so
// every date below is approximated to the first of the derived month, measured
// from 2026-07-30. Recent ones are close; "a year ago" could be off by months.
// The GBP dashboard shows exact dates to you as the owner — if you want them
// precise, read them there and correct these. Displayed as "Month Year" rather
// than "3 months ago" on purpose: a relative label baked into a static build
// silently rots.

export type Review = {
  author: string;
  /** 1-5, as given on Google. */
  rating: number;
  /** Approximate ISO date; see note above. */
  date: string;
  text: string;
  /** True when Google truncated the text behind a "More" link. */
  truncated?: boolean;
  /** Shown on the homepage. The rest appear on /reviews. */
  featured?: boolean;
};

/** Read off the profile on 2026-12-07 (Maps: 5.0, 33). Update when the count moves. */
export const aggregate: { rating: number; count: number } | null = {
  rating: 5.0,
  count: 33,
};

export const reviews: Review[] = [
  {
    author: "Ishita Gupta",
    rating: 5,
    date: "2026-04-01",
    text: "You built my confidence so much that I've started making my own recipes🫶 Thank u soo much di 🥹😘",
    featured: true,
  },
  {
    author: "Meenakshi Choudhary",
    rating: 5,
    date: "2025-07-01",
    text: "After looking around quite a bit, I found Nedelsa baking classes run by Sona Gupta. She is very interactive and very good teacher. The cakes I baked in the first session itself was a big hit among my kids and other family members. Looking forward to learn cookies and other yummies! Thanks Sona 😊",
    featured: true,
  },
  {
    author: "Bikramjeet Singh",
    rating: 5,
    date: "2025-07-01",
    text: "The cookie classes were absolutely amazing! Mam was knowledgeable, patient, and made the whole experience so much fun. My daughter loved learning new techniques and experimenting with different flavors. The cookies turned out perfectly delicious! Highly recommend to anyone who loves baking or wants to learn.",
    featured: true,
  },
  {
    author: "Abhiyanshi",
    rating: 5,
    date: "2026-06-01",
    text: "My experience with Nedelsa baking course is just wonderful. Sona made us aware of some great insights about baking. She is so polite and generous as a mentor, had an amazing experience overall.",
    featured: true,
  },
  {
    author: "Ritika Arora",
    rating: 5,
    date: "2026-05-01",
    text: "I joined Nedelsa for beginner baking course ,had a fabulous experience at Nedelsa! The baking classes were very detailed and beginner friendly.Highly recommended👍",
    featured: true,
  },
  {
    author: "sadhana Sahoo",
    rating: 5,
    date: "2025-07-01",
    text: "It was a very good time with Nedelsa. Every day was different and I was excited to know what new things we will learn today. Sona mam's behaviour is very friendly & very good. If you are bored of your daily routine then you can join Nedelsa you feel very good. This is my own experience",
    featured: true,
  },
  {
    author: "Reena Yadav",
    rating: 5,
    date: "2025-07-01",
    text: "Nedelsa Baking classes is very interesting baking class. Sona Ma'am is very good teacher, her teaching style is very good. In all class you make us so easy to understand. You teach us lots of variety.",
  },
  {
    author: "Shyam Solanki",
    rating: 5,
    date: "2025-07-01",
    text: "I joined Nedelsa few months back for beginner baking classes had a positive and fun filled experience.I enjoyed learning new skill and all the sessions were hands-on. I highly recommend Nedelsa baking classes",
  },
  {
    author: "Pooja Dhingra",
    rating: 5,
    date: "2026-04-01",
    text: "Just completed a 2-day bread workshop with Sona, and I couldn't have asked for a better mentor . Her attention to detail, patience, and clarity in teaching makes even the complex techniques feel simple . From yeast activation to bread …",
    truncated: true,
  },
  {
    author: "Mahak Sobti",
    rating: 5,
    date: "2025-07-01",
    text: "I recently attended a gluten-free tea cake class, and it was an amazing experience! Sona's teaching style was incredibly smooth and friendly, making everything so easy to understand. She not only explained every detail but also made sure I …",
    truncated: true,
  },
  {
    author: "Aditi Sisodiya",
    rating: 5,
    date: "2025-07-01",
    text: "I recently attended a beginner baking course and it was truly one of the best decisions I've made! The course was well-structured, super beginner-friendly, and full of hands-on learning. A special shoutout to our teacher she is the sweetest …",
    truncated: true,
  },
  {
    author: "Radhika Chauhan",
    rating: 5,
    date: "2026-05-01",
    text: "I had a really great experience learning baking at Nedelsa. ✨The classes were enjoyable, beginner-friendly, and everything was explained very clearly. From basic techniques to important baking tips and common mistakes, every detail was …",
    truncated: true,
  },
  {
    author: "Rekha Guleria",
    rating: 5,
    date: "2026-04-01",
    text: "I thoroughly enjoyed the Bread baking class.\nPractical tips made the process feel easy, at the end I was confident and inspired to bake at home. …",
    truncated: true,
  },
  {
    author: "Pooja Gupta",
    rating: 5,
    date: "2026-03-01",
    text: "Thank-you Ma'am, for your commendable guidance and so much support. Thank you so much, for such a great experience. I would recommend everyone!",
  },
  {
    author: "pulkit chawla",
    rating: 5,
    date: "2026-04-01",
    text: "At Nedelsa it's really wonderful to b at.\nSona is very good .\nHer recipes r very simple to work on\nPls join her for good appreciable work",
  },
  {
    author: "manisha nautiyal",
    rating: 5,
    date: "2025-07-01",
    text: "The best baking class experience.\nWonderful learning .she is very polite and handles all the classes very well.i would love to join again",
  },
  {
    author: "Vrinda",
    rating: 5,
    date: "2026-06-01",
    text: "An immersive experience. From baking to cold sets, loved every bit of it.",
  },
  {
    author: "harshita sharma",
    rating: 5,
    date: "2026-04-01",
    text: "Wonderful experience, highly recommended.",
  },
  {
    author: "Renu yadav Yadav",
    rating: 5,
    date: "2026-04-01",
    text: "Nice experience ....must explore new things in life",
  },
  {
    author: "Saba Khan",
    rating: 5,
    date: "2024-07-01",
    text: "Beautiful and delicious cake by Nedelas. thank you so much Sona 😍😊",
  },
];

export const hasReviews = reviews.length > 0;
export const featuredReviews = reviews.filter((r) => r.featured);
