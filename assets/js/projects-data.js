/* ============================================================
   PROJECTS DATA  -  edit this one file to update the whole site
   ============================================================
   The home page Recent Projects, the Work page and every
   category gallery page all read from the PROJECTS list below.

   HOW TO ADD A NEW PROJECT
   1. Put your photo in:  images/work/<category>/your-photo.jpg
      Example:            images/work/posters/ramadan-poster.jpg
   2. Copy one project block below (from { to },) and paste it
      at the TOP of the list. Newest projects go first.
   3. Change the title, category, image, alt, description,
      year and tools. Keep the quotes and commas as they are.
   4. Set recent: true if it should show in Recent Projects
      on the home page. Set featured: true for your best work.
   5. Save this file and commit. That is all, every page updates.

   CATEGORY NAMES (use exactly one of these, in quotes):
   "logo-design"  "brand-identity"  "social-media-design"
   "posters"      "print-work"      "website-design"
   "ai-assisted-visuals"

   The example entries below use placeholder artwork from
   assets/img/work/. Replace them with your real projects,
   then delete the examples you no longer need.
   ============================================================ */

window.PROJECTS = [
  {
    title: "Example: coffee brand logo mark",
    category: "logo-design",
    image: "assets/img/work/logo-design-example-1.svg",
    alt: "Example placeholder artwork for a coffee brand logo mark",
    description: "Placeholder example. Replace this with a real logo project and a short line about the thinking behind the mark.",
    year: "2026",
    tools: ["Illustrator"],
    featured: true,
    recent: true
  },
  {
    title: "Example: law firm social campaign visuals",
    category: "ai-assisted-visuals",
    image: "assets/img/work/ai-assisted-visuals-example-1.svg",
    alt: "Example placeholder artwork for editorial social campaign visuals",
    description: "Placeholder example. Replace this with a real AI-assisted visual and explain how the image was directed and finished by hand.",
    year: "2026",
    tools: ["Photoshop", "AI image tools"],
    featured: true,
    recent: true
  },
  {
    title: "Example: restaurant brand identity set",
    category: "brand-identity",
    image: "assets/img/work/brand-identity-example-1.svg",
    alt: "Example placeholder artwork for a restaurant brand identity set",
    description: "Placeholder example. Replace this with a real identity project showing logo, colour and type working together.",
    year: "2026",
    tools: ["Illustrator", "InDesign"],
    featured: true,
    recent: true
  },
  {
    title: "Example: service poster series",
    category: "posters",
    image: "assets/img/work/posters-example-1.svg",
    alt: "Example placeholder artwork for a service poster",
    description: "Placeholder example. Replace this with a real poster and a short note on the idea behind it.",
    year: "2026",
    tools: ["Photoshop", "Illustrator"],
    featured: false,
    recent: true
  },
  {
    title: "Example: Instagram carousel system",
    category: "social-media-design",
    image: "assets/img/work/social-media-design-example-1.svg",
    alt: "Example placeholder artwork for an Instagram carousel design",
    description: "Placeholder example. Replace this with a real social media design and explain the template system behind it.",
    year: "2026",
    tools: ["Photoshop", "Figma"],
    featured: false,
    recent: true
  },
  {
    title: "Example: portfolio website design",
    category: "website-design",
    image: "assets/img/work/website-design-example-1.svg",
    alt: "Example placeholder artwork for a portfolio website homepage",
    description: "Placeholder example. Replace this with a screenshot of a real website and a note on what it needed to do.",
    year: "2026",
    tools: ["Figma", "HTML", "CSS"],
    featured: false,
    recent: true
  },
  {
    title: "Example: monogram logo exploration",
    category: "logo-design",
    image: "assets/img/work/logo-design-example-2.svg",
    alt: "Example placeholder artwork for a monogram logo exploration",
    description: "Placeholder example. A second logo slot, ready for a real mark and the story behind its shapes.",
    year: "2026",
    tools: ["Illustrator"],
    featured: false,
    recent: false
  },
  {
    title: "Example: brand guidelines spread",
    category: "brand-identity",
    image: "assets/img/work/brand-identity-example-2.svg",
    alt: "Example placeholder artwork for a brand guidelines page",
    description: "Placeholder example. Use this slot for guideline pages, stationery or packaging from a real identity project.",
    year: "2026",
    tools: ["InDesign", "Illustrator"],
    featured: false,
    recent: false
  },
  {
    title: "Example: weekly social post template",
    category: "social-media-design",
    image: "assets/img/work/social-media-design-example-2.svg",
    alt: "Example placeholder artwork for a weekly social media post template",
    description: "Placeholder example. Use this slot for a real post design that follows a consistent visual system.",
    year: "2026",
    tools: ["Photoshop"],
    featured: false,
    recent: false
  },
  {
    title: "Example: event poster design",
    category: "posters",
    image: "assets/img/work/posters-example-2.svg",
    alt: "Example placeholder artwork for an event poster",
    description: "Placeholder example. Use this slot for a real event or campaign poster.",
    year: "2026",
    tools: ["Photoshop"],
    featured: false,
    recent: false
  },
  {
    title: "Example: company profile brochure",
    category: "print-work",
    image: "assets/img/work/print-work-example-1.svg",
    alt: "Example placeholder artwork for a company profile brochure cover",
    description: "Placeholder example. Replace this with a real brochure, profile or editorial print piece.",
    year: "2026",
    tools: ["InDesign", "Photoshop"],
    featured: true,
    recent: true
  },
  {
    title: "Example: business card and letterhead set",
    category: "print-work",
    image: "assets/img/work/print-work-example-2.svg",
    alt: "Example placeholder artwork for a business card and letterhead set",
    description: "Placeholder example. Use this slot for stationery or other printed brand material.",
    year: "2026",
    tools: ["Illustrator", "InDesign"],
    featured: false,
    recent: false
  },
  {
    title: "Example: landing page design",
    category: "website-design",
    image: "assets/img/work/website-design-example-2.svg",
    alt: "Example placeholder artwork for a landing page design",
    description: "Placeholder example. Use this slot for a real landing page or website section design.",
    year: "2026",
    tools: ["Figma"],
    featured: false,
    recent: false
  },
  {
    title: "Example: AI-assisted editorial scene",
    category: "ai-assisted-visuals",
    image: "assets/img/work/ai-assisted-visuals-example-2.svg",
    alt: "Example placeholder artwork for an AI-assisted editorial scene",
    description: "Placeholder example. Use this slot for a real AI-assisted scene, finished with manual compositing and text.",
    year: "2026",
    tools: ["Photoshop", "AI image tools"],
    featured: false,
    recent: false
  }
];

/* Category names shown on project cards. You normally do not
   need to edit this part. */
window.CATEGORY_NAMES = {
  "logo-design": "Logo design",
  "brand-identity": "Brand identity",
  "social-media-design": "Social media design",
  "posters": "Posters",
  "print-work": "Print work",
  "website-design": "Website design",
  "ai-assisted-visuals": "AI-assisted visuals"
};

/* ============================================================
   FROM MY FEED  -  flip cards on the home page
   ============================================================
   HOW TO ADD A FEED POST (Instagram, Facebook, YouTube, Behance)
   1. Put the thumbnail image in:  images/feed/your-thumb.jpg
      (square works best, the card keeps the same cube shape)
   2. Copy one block below, paste it at the TOP of the list.
   3. Change platform, title, link and thumbnail.
   That is all. The blurred front, flip animation and redirect
   to your link happen automatically for every entry.
   ============================================================ */
window.FEED_ITEMS = [
  {
    platform: "Instagram",
    title: "@sheikh.marq_",
    link: "https://www.instagram.com/sheikh.marq_/",
    thumbnail: "assets/img/feed/instagram-sheikh-marq.svg"
  },
  {
    platform: "Instagram",
    title: "@musharaf_smart",
    link: "https://www.instagram.com/musharaf_smart/",
    thumbnail: "assets/img/feed/instagram-musharaf-smart.svg"
  },
  {
    platform: "YouTube",
    title: "@sheikhmarq",
    link: "https://www.youtube.com/@sheikhmarq",
    thumbnail: "assets/img/feed/youtube-sheikhmarq.svg"
  },
  {
    platform: "Behance",
    title: "sheikh-marq",
    link: "https://www.behance.net/sheikh-marq",
    thumbnail: "assets/img/feed/behance-sheikh-marq.svg"
  }
];
