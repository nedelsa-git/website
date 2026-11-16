// Course catalogue, transcribed verbatim from the live Squarespace pages
// (/beginner-baking-course, /advanced-baking-course, /short-term-classes)
// on 2026-07-30. Typos in the source have been corrected; wording has not
// been rewritten — porting content unchanged is what protects the rankings.
//
// PRICES: displayed as a single all-in number — no "+ GST" anywhere, by
// instruction 2026-08-02. The Beginner Baking Course fee (Rs 27,000) is
// confirmed. The rest are still NEEDS CONFIRMATION and the seven short-term
// courses render "Ask for pricing" until real numbers arrive.

import { whatsappLink } from "./site";

export type Course = {
  slug: string;
  title: string;
  kind: "programme" | "workshop";
  duration: string;
  /** Rupees, all in. null renders as "Ask for pricing". */
  price: number | null;
  priceConfirmed: boolean;
  eggless: boolean;
  /** Card/banner artwork under public/images/cards/. Undefined renders no
      media block, so a course without art degrades to the plain card. */
  image?: string;
  summary: string;
  /** Short line for cards and search results. */
  blurb: string;
  modules: { title: string; points: string[] }[];
  outcomes?: string[];
  /** Overrides for the detail page's <title> and meta description. */
  seoTitle?: string;
  seoDescription?: string;
  /** A dated live session sold on its own. While set, the course is featured
      above the programmes and its card sells this session. The site is
      static: delete the whole field after the date and redeploy, and the
      course falls back to an ordinary on-demand short-term course. */
  session?: {
    mode: "online";
    /** Human label, e.g. "Fri 27 Nov, 4–6 pm IST". */
    label: string;
    shortDate: string;
    startDate: string;
    endDate: string;
    price: number;
    includes: string[];
    /** Google Form. null falls back to a prefilled WhatsApp message. */
    signupUrl: string | null;
  };
};

export const courses: Course[] = [
  {
    slug: "christmas-plum-cake",
    image: "/images/cards/christmas-plum-cake.webp",
    title: "Eggless Christmas Plum Cake Workshop",
    kind: "workshop",
    duration: "2 hours",
    // In-studio price, any date on request. Confirmed by Ayan 2026-11-15.
    price: 5000,
    priceConfirmed: true,
    eggless: true,
    seoTitle: "Eggless Plum Cake Class, Live 27 Nov",
    seoDescription:
      "A 2-hour live online class with Sona on 27 Nov, 4–6 pm IST. Fruit soaking, black jack from scratch and a fail-proof eggless plum cake. ₹899, recording included.",
    summary:
      "Two hours, live with Sona, on the cake most people only buy: an eggless Christmas plum cake. You learn to soak the fruit two ways, make black jack from scratch, and bake a recipe that works the first time, then how to store it so it keeps.",
    blurb: "Live online on 27 Nov, or in the studio on a date you pick.",
    modules: [
      {
        title: "What you learn",
        points: [
          "How to choose and prep Christmas fruits: an instant soaking method and the traditional alcohol-based soak",
          "How to make black jack from scratch",
          "A fail-proof plum cake recipe",
          "How to store it and how long it keeps",
        ],
      },
    ],
    outcomes: [
      "Soak dried fruit quickly when Christmas sneaks up on you, or the slow traditional way",
      "Make your own black jack instead of buying colouring",
      "Bake a dark, moist eggless plum cake and know how long it will keep",
    ],
    session: {
      mode: "online",
      label: "Fri 27 Nov, 4–6 pm IST",
      shortDate: "27 Nov",
      startDate: "2026-11-27T16:00:00+05:30",
      endDate: "2026-11-27T18:00:00+05:30",
      price: 899,
      includes: [
        "The class recording, yours for a week",
        "A bonus egg-based recipe",
        "WhatsApp support after the class",
      ],
      signupUrl: "https://forms.gle/vDmUZVwnSPYjxcrD7",
    },
  },

  {
    slug: "beginner-baking-course",
    image: "/images/cards/beginner-baking-course.webp",
    title: "Beginner Baking Course",
    kind: "programme",
    duration: "3 weeks",
    price: 27000,
    priceConfirmed: true,
    eggless: false,
    summary:
      "Your first step into baking. Whether you are a complete novice or brushing up on the basics, this course takes you from theory through to a finished celebration cake.",
    blurb: "Theory to celebration cakes, over three weeks.",
    modules: [
      {
        title: "Module 1: Introduction",
        points: [
          "Theory concepts about baking",
          "Understanding baking equipment",
          "Workstation and kitchen hygiene practices",
          "Oven temperature, baking times, and checking for doneness",
          "How to measure ingredients",
          "Understanding the oven",
          "Product and vendor details",
          "Know about the baker's tool kit",
        ],
      },
      {
        title: "Module 2: Cake sponges",
        points: [
          "Learn to make 3 different cake sponges",
          "Vanilla cake sponge",
          "Chocolate cake sponge",
          "Red velvet cake sponge",
        ],
      },
      {
        title: "Module 3: Tea cakes",
        points: [
          "Learn to make 4 different types of tea cakes",
          "Learn to convert recipes",
          "Learn about different toppings",
          "Shelf life of tea cakes and correct storage method",
        ],
      },
      {
        title: "Module 4: Celebration and birthday cakes",
        points: [
          "Different types of frostings (whipped cream, chocolate ganache, 1 type of buttercream)",
          "Different categories of chocolate",
          "How to layer, frost and level cakes",
          "How to troubleshoot problem areas",
          "Understanding different ganache ratios",
          "The correct way of storing cakes and frostings",
          "Different types of piping techniques",
          "Understanding how to add colours",
          "Vendors and product details",
        ],
      },
      {
        title: "Module 5: Muffins and cupcakes",
        points: [
          "Learn 2 types of muffins",
          "Learn 3 types of cupcakes",
          "Bonus recipes included",
        ],
      },
    ],
  },

  {
    slug: "home-baker-starter-pack",
    image: "/images/cards/home-baker-starter-pack.webp",
    title: "Home-Baker Starter Pack",
    kind: "programme",
    duration: "4 weeks",
    price: 36000,
    priceConfirmed: false,
    eggless: false,
    summary:
      "The package for people who want to open their own home baking business. Seven modules take you from curious beginner to confident baker, finishing with photography, pricing and packaging. These are 100% hands-on classes.",
    blurb:
      "Everything you need to start taking orders. Four weeks, fully hands-on.",
    modules: [
      {
        title: "Module 1: Baking basics",
        points: [
          "Master the essential ingredients and their roles",
          "Proper measuring techniques",
          "Common baking terms and equipment",
          "Essential baking techniques",
          "The science of leavening: baking soda versus baking powder",
          "How different flours change the final product",
          "Understand your oven and baking temperatures",
          "Know about the baker's tool kit",
        ],
      },
      {
        title: "Module 2: Tea time cakes",
        points: [
          "Different types of commercial tea time cakes",
          "Honey almond tea cake",
          "Lemon blueberry",
          "Classic marble cake",
          "Hazelnut rocher cake",
          "Festive nutty delight cake",
          "Bonus recipes and variations covered",
        ],
      },
      {
        title: "Module 3: Gourmet cookies",
        points: [
          "Drop cookies, commercial healthy cookies and shortbreads",
          "Learn to make 5 types of gourmet cookies, bonus recipes included",
          "Cookie dough techniques: creaming, chilling, and everything in between",
          "Mix-ins, frostings and decorative toppings",
        ],
      },
      {
        title: "Module 4: Celebration and birthday cakes",
        points: [
          "3 different cake sponges and 6 flavour pairings for celebration cakes",
          "Vanilla, chocolate and red velvet sponges",
          "Frostings: whipped cream, 3 chocolate ganaches, 2 buttercream recipes",
          "Different categories of chocolate",
          "How to layer, frost and level cakes",
          "How to troubleshoot problem areas",
          "Understanding different ganache ratios",
          "Correct storage of cakes and frostings",
          "Different types of piping techniques",
          "Understanding how to add colours",
          "Vendors and product details",
        ],
      },
      {
        title: "Module 5: Cupcakes",
        points: [
          "Bake light and airy cupcakes",
          "Silky smooth buttercream frosting",
          "Piping techniques for cupcake designs, no artistic experience required",
        ],
      },
      {
        title: "Module 6: Muffins",
        points: [
          "4 different commercial muffin recipes",
          "Bonus recipes and variations covered",
          "The secrets of a perfect rise and spongy muffins",
        ],
      },
      {
        title: "Module 7: Photography, pricing and packaging",
        points: [
          "How to photograph your baking with props",
          "Trending ways to package your product",
          "The art of correct pricing",
          "How to store and share what you have made",
        ],
      },
    ],
    outcomes: [
      "Bake from scratch instead of store-bought mixes",
      "Experiment with flavours and techniques to create your own recipes",
      "Start your own home baking business",
    ],
  },

  {
    slug: "doughnuts-masterclass",
    image: "/images/cards/doughnuts-masterclass.webp",
    title: "Doughnuts Masterclass",
    kind: "workshop",
    duration: "1 day",
    price: null,
    priceConfirmed: false,
    eggless: false,
    summary: "The science of making perfect doughnuts and bombolonis.",
    blurb: "Seven doughnuts and bombolonis, plus bonus recipes.",
    modules: [
      {
        title: "What you will learn",
        points: [
          "Understanding how yeast works",
          "Correct method of proofing and frying",
          "Temperature control",
          "Shaping and filling techniques",
          "Flavour variations",
          "Different design techniques",
          "Pricing and packaging",
        ],
      },
      {
        title: "Workshop contents",
        points: [
          "Chocolate doughnuts",
          "French glaze doughnut",
          "French chocolate glaze doughnut",
          "Nutella bomboloni",
          "Hazelnut bomboloni",
          "Cream cheese bomboloni",
          "Berries and cream bomboloni",
          "Bonus recipes",
        ],
      },
    ],
  },

  {
    slug: "cupcake-masterclass",
    image: "/images/cards/cupcake-masterclass.webp",
    title: "Cupcake Masterclass",
    kind: "workshop",
    duration: "2 days",
    price: null,
    priceConfirmed: false,
    eggless: false,
    summary: "Sponges, piping and frostings across five cupcake recipes.",
    blurb: "Five cupcakes, two sponges, and the piping to finish them.",
    modules: [
      {
        title: "What you will learn",
        points: [
          "Learn to make vanilla sponge and chocolate sponge",
          "Different piping techniques",
          "Different frostings",
          "Flavour variations",
          "Different design techniques",
          "Pricing and packaging",
        ],
      },
      {
        title: "Workshop contents",
        points: [
          "Caramel cupcakes",
          "Chocolate cupcakes",
          "KitKat cupcakes",
          "Oreo cupcakes",
          "Vanilla cupcakes",
          "Bonus recipes",
        ],
      },
    ],
  },

  {
    slug: "all-about-breads",
    image: "/images/cards/all-about-breads.webp",
    title: "All About Breads",
    kind: "workshop",
    duration: "2 days",
    price: null,
    priceConfirmed: false,
    eggless: false,
    summary:
      "Six breads, no preservatives, no fancy equipment, using ingredients you can buy locally.",
    blurb: "Focaccia to babka. No preservatives, no special equipment.",
    modules: [
      {
        title: "What you will learn",
        points: [
          "Variations to make different kinds of breads",
          "The correct ways of proofing and shaping, and countless tips",
          "Temperatures for baking breads",
          "Brands of ingredients, their storage and shelf life",
          "In-depth knowledge of tools, ingredients and the science of baking breads",
          "No added preservatives, using ingredients easily available at home",
          "No fancy equipment required",
        ],
      },
      {
        title: "Contents",
        points: [
          "Focaccia bread",
          "Honey oats bread",
          "Mixed seed multigrain loaf bread",
          "Chocolate babka bread",
          "Tandoori babka bread",
          "Korean cream cheese buns",
          "Bonus recipes provided",
        ],
      },
    ],
  },

  {
    slug: "eggless-brownies",
    image: "/images/cards/eggless-brownies.webp",
    title: "All About Eggless Brownies",
    kind: "workshop",
    duration: "1 day",
    price: null,
    priceConfirmed: false,
    eggless: true,
    summary:
      "Five brownie recipes from scratch, including the technique for perfect cracks without eggs. No premix, no artificial components.",
    blurb: "Five brownies, and the trick to cracks without eggs.",
    modules: [
      {
        title: "Basics",
        points: [
          "Basic baking concepts",
          "Overview of different baking tools",
          "Types of baking equipment",
          "Understanding different temperatures",
          "How to measure ingredients",
          "Baking tips and tricks",
          "How to store brownies the right way",
          "Product and vendor details",
        ],
      },
      {
        title: "Five recipes",
        points: [
          "Oreo brownies (can be converted to KitKat brownies)",
          "Walnut brownies",
          "Nutella brownies",
          "Red velvet cheesecake brownies",
          "Lotus Biscoff brownies",
        ],
      },
    ],
    outcomes: [
      "Make both cakey and fudgy brownies",
      "Work with many recipe variations",
      "Have in-depth knowledge about brownies",
    ],
  },

  {
    slug: "eggless-tea-cakes",
    image: "/images/cards/eggless-tea-cakes.webp",
    title: "Eggless Tea Cake Class",
    kind: "workshop",
    duration: "2 days",
    price: null,
    priceConfirmed: false,
    eggless: true,
    summary:
      "Six tea cakes, soft and spongy, with no artificial colour, flavour or preservatives.",
    blurb: "Six tea cakes. No artificial colour, flavour or preservatives.",
    modules: [
      {
        title: "Basics",
        points: [
          "Basic baking concepts and baking tools",
          "How to bake in an oven and a microwave",
          "Understanding different temperatures",
          "How to measure ingredients",
          "How to store cakes the right way",
          "Product and vendor details",
        ],
      },
      {
        title: "Six recipes",
        points: [
          "Classic blueberry tea cake",
          "Chocolate hazelnut tea cake",
          "Tutti frutti tea cake",
          "Honey almond tea cake",
          "Coffee walnut tea cake",
          "Chocolate chip banana bread",
        ],
      },
    ],
    outcomes: [
      "Bake moist tea cakes without artificial colour, flavour or preservatives",
      "Interchange any of these recipes as needed",
    ],
  },

  {
    slug: "eggless-muffins",
    image: "/images/cards/eggless-muffins.webp",
    title: "Eggless Muffin Class",
    kind: "workshop",
    duration: "2 days",
    price: null,
    priceConfirmed: false,
    eggless: true,
    summary:
      "Seven muffin recipes for novice and experienced bakers alike, made without premix or artificial components.",
    blurb: "Seven muffins, from double chocolate to apple cinnamon.",
    modules: [
      {
        title: "Basics",
        points: [
          "Basic baking concepts and baking tools",
          "How to bake in an oven and a microwave",
          "Understanding different temperatures",
          "How to measure ingredients",
          "How to store cakes and muffins the right way",
          "Product and vendor details",
        ],
      },
      {
        title: "Seven recipes",
        points: [
          "Double chocolate chip muffins",
          "Lemon blueberry muffins",
          "Banana oatmeal chocolate chip muffins",
          "Date and honey muffins",
          "Honey almond muffins",
          "Coffee walnut muffins",
          "Apple cinnamon muffins",
        ],
      },
    ],
    outcomes: [
      "Bake moist muffins without artificial colour, flavour or preservatives",
      "Interchange any of these recipes as needed",
      "Have in-depth knowledge about muffins",
    ],
  },

  {
    slug: "eggless-cookies-masterclass",
    image: "/images/cards/eggless-cookies-masterclass.webp",
    title: "Eggless Cookies Masterclass",
    kind: "workshop",
    duration: "2 days",
    price: null,
    priceConfirmed: false,
    eggless: true,
    summary:
      "Seven homemade artisanal cookies. Sona's best-selling recipes, taught from scratch without premix — the only cookie course you will ever need.",
    blurb: "Seven artisanal cookies, including bulk technique.",
    modules: [
      {
        title: "Basics",
        points: [
          "Basic baking concepts and baking tools",
          "How to bake in an oven and a microwave",
          "Understanding different temperatures",
          "How to measure ingredients",
          "How to store cookies the right way",
          "Product and vendor details",
        ],
      },
      {
        title: "Seven recipes",
        points: [
          "Double chocolate chip cookies",
          "Peanut butter cookies",
          "Healthy whole wheat oatmeal cookies",
          "Classic butter jeera cookies",
          "Grandma's favourite gur saunf cookies",
          "Almond biscotti",
          "Orange shortbread",
        ],
      },
    ],
    outcomes: [
      "Bake homemade cookies like a pro",
      "Interchange any of these recipes as needed",
      "Make cookies in bulk",
    ],
  },
];

export const programmes = courses.filter((c) => c.kind === "programme");
export const workshops = courses.filter((c) => c.kind === "workshop" && !c.session);
/** Courses with a dated live session: shown above everything else. */
export const featured = courses.filter((c) => c.session);

export function formatRupees(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

/** Where the session's sign-up button goes: the form, or WhatsApp until
    there is one. */
export function signupHref(c: Course): string {
  if (!c.session) return "";
  return (
    c.session.signupUrl ??
    whatsappLink(`Hi Sona, I'd like to sign up for the ${c.title} on ${c.session.label}.`)
  );
}

export function formatPrice(c: Course): string {
  if (c.price === null) return "Ask for pricing";
  return formatRupees(c.price);
}
