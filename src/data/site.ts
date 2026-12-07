// Single source of truth for everything that isn't page copy.
// Values marked NEEDS CONFIRMATION were carried over from the Squarespace site
// or inferred; see CONTENT-NEEDED.md at the repo root.

export const site = {
  name: "Nedelsa by Sona",
  shortName: "Nedelsa",
  url: "https://nedelsa.co",
  tagline: "Hands-on baking classes in Central Delhi and Greater Noida",

  founder: {
    name: "Sona Gupta",
    role: "Founder and instructor",
    // Her own words from the current homepage. Do not embellish this —
    // no invented years of service, no invented former employer.
    blurb: "a software engineer turned baker, tutor and entrepreneur",
  },

  contact: {
    // Confirmed 2026-07-30. Matches the wa.me link on the current site.
    phone: "+918595881741",
    phoneDisplay: "+91 85958 81741",
    email: "nedelsaworld@gmail.com",
    whatsapp: "918595881741",
  },

  social: {
    instagram: "https://instagram.com/nedelsa.co",
    instagramHandle: "@nedelsa.co",
    // The alumni WhatsApp community. Carried over from the current homepage
    // ("For upcoming baking class announcements join our channel").
    whatsappCommunity:
      "https://chat.whatsapp.com/Dtm7h7kVIb82jSckUSD9w6?mode=ac_t",
  },

  /** Google Business Profile. The "read all reviews on Google" target. */
  reviewLink: "https://share.google/n4qWeMuIRn5p7eyok",

  // Sitewide announcement bar. Set `text` to null to hide it entirely.
  announcement: {
    text: null as string | null,
    href: null as string | null,
  },

  locations: [
    {
      id: "delhi",
      name: "Central Delhi",
      // `region` is the schema.org addressRegion (the state), not a display
      // label. Anything narrower than the city is deliberately not published.
      region: "Delhi",
      published: true,
      // NEEDS: this studio is not on the Google Business Profile yet. Add the
      // street address here AND create a second GBP listing for it — the Delhi
      // location cannot rank in the local pack without its own profile.
      streetAddress: null as string | null,
      postalCode: null as string | null,
      plusCode: null as string | null,
    },
    {
      id: "greater-noida",
      name: "Greater Noida",
      region: "Uttar Pradesh",
      published: true,
      // Transcribed from the Google Business Profile 2026-07-30. Kept
      // character-for-character identical to the GBP on purpose: NAP
      // consistency is a local ranking factor.
      streetAddress: "Knowledge Park II",
      postalCode: "201310",
      plusCode: "FF4W+MR Greater Noida, Uttar Pradesh, India",
    },
  ],

  /** From the Google Business Profile. Keep in sync with the GBP. */
  openingHours: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "10:30",
    closes: "19:00",
  },

  /** Live online classes run alongside the offline batches. */
  onlineClasses: true,

  // Everything routes through WhatsApp today because that is what converts
  // on the current site. Swap `mode` to "form" or "both" when decided.
  enquiry: {
    mode: "whatsapp" as "whatsapp" | "form" | "both",
    defaultMessage: "Hi! I want to enquire about baking classes at Nedelsa. My location is __, preferences __",
  },
} as const;

export const publishedLocations = site.locations.filter((l) => l.published);

/** "Central Delhi · Greater Noida · Online" — header and footer strapline. */
export const locationLine = [
  ...publishedLocations.map((l) => l.name),
  ...(site.onlineClasses ? ["Online"] : []),
].join(" · ");

/** Course enquiry text. The blanks ask for area and timing up front, which
    saves the "Where are you based?" round trip in every chat. */
export function enquiryMessage(courseTitle?: string): string {
  return courseTitle
    ? `Hi Sona, I'd like to know about the next ${courseTitle} batch. My location is __, preferences __`
    : site.enquiry.defaultMessage;
}

/** Builds a wa.me deep link with a prefilled, course-specific message. */
export function whatsappLink(message?: string): string {
  const text = encodeURIComponent(message ?? site.enquiry.defaultMessage);
  return `https://wa.me/${site.contact.whatsapp}?text=${text}`;
}
