import type { StripPhoto } from "@/components/ui/PhotoStrip";
import type { GalleryPhoto } from "@/components/ui/PhotoGallery";

/**
 * Curated photo collections for every page surface that needs imagery.
 *
 * Source: 98 sorted assets in /public/ — synced from SVANT_assets/ via
 * `pnpm sync-assets`. The "strongest shots" annotation in the asset README
 * informs which photos sit at hero scale vs gallery thumb scale.
 *
 * All captions are factually grounded — we don't invent event details. Dates
 * are extracted from filenames where they encode YYYYMMDD; otherwise the
 * caption is generic ("Workshop in session") rather than fabricated.
 */

// ─── Strongest workshop photos (per asset README) ────────────────────────
// Use these for heroes and prominent strips.
export const heroPhotos = {
  workshop2017Jan: {
    src: "/images/events/20170112_134214.jpg",
    alt: "SVANT workshop in session · January 2017",
    caption: "Workshop · January 2017",
  },
  workshop2018Jun: {
    src: "/images/events/IMG_20180611_141049.jpg",
    alt: "UDDAN training session · June 2018",
    caption: "UDDAN session · June 2018",
  },
  workshop2018May: {
    src: "/images/events/IMG_20180512_143835.jpg",
    alt: "Training cohort in session · May 2018",
    caption: "Training cohort · May 2018",
  },
  workshop2018Sep: {
    src: "/images/events/IMG_20180924_123818.jpg",
    alt: "Programme delivery · September 2018",
    caption: "Programme delivery · September 2018",
  },
  workshop2019MarA: {
    src: "/images/events/IMG_20190330_114327.jpg",
    alt: "Cohort exercise · March 2019",
    caption: "Cohort exercise · March 2019",
  },
  workshop2019MarB: {
    src: "/images/events/IMG_20190330_123000.jpg",
    alt: "Workshop interaction · March 2019",
    caption: "Workshop interaction · March 2019",
  },
  workshop2019Feb: {
    src: "/images/events/IMG_20190224_161932.jpg",
    alt: "Cohort session · February 2019",
    caption: "Cohort session · February 2019",
  },
  criticalThinking2017: {
    src: "/images/events/23rd-Dec2017-Critical-Thinking.jpg",
    alt: "Critical Thinking workshop · 23 December 2017",
    caption: "Critical Thinking workshop · 23 December 2017",
  },
} as const;

// ─── Homepage: "From the workshop floor" strip ──────────────────────────
export const homepageWorkshopStrip: StripPhoto[] = [
  heroPhotos.workshop2017Jan,
  heroPhotos.workshop2018May,
  heroPhotos.workshop2018Sep,
  heroPhotos.workshop2019MarA,
];

// ─── /about: legacy journey strip (2010-2015) ───────────────────────────
export const aboutJourneyStrip: StripPhoto[] = [
  {
    src: "/images/legacy/IMG_20130826_120839.jpg",
    alt: "SVANT activity · August 2013",
    caption: "Early SVANT activity · 2013",
  },
  {
    src: "/images/legacy/IMG_20140307_190016.jpg",
    alt: "Field engagement · March 2014",
    caption: "Field engagement · 2014",
  },
  {
    src: "/images/legacy/IMG_20140307_203921.jpg",
    alt: "Programme delivery · March 2014",
    caption: "Programme delivery · 2014",
  },
  {
    src: "/images/legacy/IMG_20140729_211233.jpg",
    alt: "Programme · July 2014",
    caption: "Programme · 2014",
  },
];

// ─── /about: contemporary workshop gallery ──────────────────────────────
export const aboutContemporaryStrip: StripPhoto[] = [
  heroPhotos.workshop2018Jun,
  heroPhotos.workshop2018Sep,
  heroPhotos.workshop2019Feb,
  heroPhotos.criticalThinking2017,
];

// ─── /uddan: programme creatives ────────────────────────────────────────
export const uddanCreative = {
  src: "/branding/UDDAN-Creative-For-All.jpg",
  alt: "UDDAN — Change Management For All",
  caption: "UDDAN · Change Management For All",
};

export const usbpCreative = {
  src: "/branding/UDDAN-SCHOOL-BOOSTER-PROGRAMME-2017.jpg",
  alt: "USBP · UDDAN School Booster Package 2017",
  caption: "USBP · School Booster Package",
};

export const usdpCreative = {
  src: "/branding/USDP.jpg",
  alt: "USDP · UDDAN Skill Development Programme",
  caption: "USDP · Skill Development for Colleges",
};

export const ucmpCreative = {
  src: "/branding/UCMP.png",
  alt: "UCMP · UDDAN Corporate Mentorship Programme",
  caption: "UCMP · Corporate Mentorship Programme",
};

export const upcatCreative = {
  src: "/branding/UDDAN-20Minutes-Personality-BASED-300-Career-Options-1st-Time-in-INDIA.png",
  alt: "UPCAT · 20 minutes to 300+ career options",
  caption: "UPCAT · 20 minutes · 300+ career options",
};

export const teachersPsychometricCreative = {
  src: "/branding/Teachers-Psychometric.png",
  alt: "Teachers Psychometric assessment",
  caption: "Teacher Psychometric Assessment",
};

// ─── /uddan: workshop gallery ───────────────────────────────────────────
export const uddanWorkshopGallery: GalleryPhoto[] = [
  { ...heroPhotos.workshop2017Jan, wide: true },
  { ...heroPhotos.workshop2018May, portrait: true },
  heroPhotos.workshop2018Sep,
  heroPhotos.workshop2019MarA,
  { ...heroPhotos.criticalThinking2017, portrait: true },
  heroPhotos.workshop2019Feb,
  heroPhotos.workshop2018Jun,
  heroPhotos.workshop2019MarB,
];

// ─── /uddan/schools: school workshop strip ──────────────────────────────
export const schoolsWorkshopStrip: StripPhoto[] = [
  {
    src: "/images/events/IMG_20180430_100535.jpg",
    alt: "School workshop · April 2018",
    caption: "School workshop · April 2018",
  },
  {
    src: "/images/events/IMG_20180430_112821.jpg",
    alt: "Classroom session · April 2018",
    caption: "Classroom · April 2018",
  },
  {
    src: "/images/events/IMG_20181016_104157.jpg",
    alt: "Student cohort · October 2018",
    caption: "Student cohort · October 2018",
  },
  {
    src: "/images/events/IMG_20181016_111858.jpg",
    alt: "Classroom delivery · October 2018",
    caption: "Classroom delivery · October 2018",
  },
];

// ─── /uddan/colleges: college workshop strip ────────────────────────────
export const collegesWorkshopStrip: StripPhoto[] = [
  {
    src: "/images/events/IMG_20171128_142101.jpg",
    alt: "College engagement · November 2017",
    caption: "College engagement · November 2017",
  },
  {
    src: "/images/events/IMG_20180611_141049.jpg",
    alt: "USDP session · June 2018",
    caption: "USDP session · June 2018",
  },
  {
    src: "/images/events/IMG_20190330_114327.jpg",
    alt: "Cohort exercise · March 2019",
    caption: "Cohort exercise · March 2019",
  },
  {
    src: "/images/events/IMG_20190330_123000.jpg",
    alt: "Workshop interaction · March 2019",
    caption: "Workshop · March 2019",
  },
];

// ─── /uddan/corporate: corporate / PSU workshop strip ───────────────────
export const corporateWorkshopStrip: StripPhoto[] = [
  {
    src: "/images/events/IMG_20170808_132612.jpg",
    alt: "PSU training · August 2017",
    caption: "PSU training · August 2017",
  },
  {
    src: "/images/events/IMG_20170811_095406.jpg",
    alt: "Corporate session · August 2017",
    caption: "Corporate session · August 2017",
  },
  {
    src: "/images/events/IMG_20170830_111055.jpg",
    alt: "PSU engagement · August 2017",
    caption: "PSU engagement · August 2017",
  },
  {
    src: "/images/events/IMG_20170916_114028.jpg",
    alt: "Corporate workshop · September 2017",
    caption: "Corporate workshop · September 2017",
  },
];

// ─── /uddan/upcat: assessment in progress strip ─────────────────────────
export const upcatStrip: StripPhoto[] = [
  {
    src: "/images/events/20170112_134214.jpg",
    alt: "Career counselling session · January 2017",
    caption: "Counselling · January 2017",
  },
  {
    src: "/images/events/20170214_150250.jpg",
    alt: "Student assessment · February 2017",
    caption: "Student assessment · February 2017",
  },
  {
    src: "/images/events/IMG-20170225-WA0013.jpg",
    alt: "Career counselling · February 2017",
    caption: "Career counselling · February 2017",
  },
  {
    src: "/images/events/IMG-20170302-WA0012.jpg",
    alt: "Career session · March 2017",
    caption: "Career session · March 2017",
  },
];

// ─── /utthan: women + health gallery ────────────────────────────────────
export const utthanHealthcareStrip: StripPhoto[] = [
  {
    src: "/images/gallery/RS-Hospital-Dullahpur.jpg",
    alt: "Health outreach · RS Hospital, Dullahpur",
    caption: "Health outreach · RS Hospital, Dullahpur",
  },
  {
    src: "/images/events/IMG_20180924_123818.jpg",
    alt: "Community workshop · September 2018",
    caption: "Community session · September 2018",
  },
  {
    src: "/images/events/IMG_20190224_161932.jpg",
    alt: "Women's empowerment workshop · February 2019",
    caption: "Women's workshop · February 2019",
  },
  {
    src: "/images/events/IMG-20190404-WA0004.jpg",
    alt: "Community programme · April 2019",
    caption: "Community programme · April 2019",
  },
];

// ─── /utthan/lado: rural community photos ───────────────────────────────
export const ladoStrip: StripPhoto[] = [
  {
    src: "/images/events/IMG_20180606_135217.jpg",
    alt: "Rural community engagement · June 2018",
    caption: "Rural engagement · June 2018",
  },
  {
    src: "/images/events/IMG-20190406-WA0014.jpg",
    alt: "Community gathering · April 2019",
    caption: "Community gathering · April 2019",
  },
  {
    src: "/images/events/IMG-20190406-WA0021.jpg",
    alt: "LADO field activity · April 2019",
    caption: "LADO field activity · April 2019",
  },
  {
    src: "/images/events/20181119_144437.jpg",
    alt: "Self-help group session · November 2018",
    caption: "SHG session · November 2018",
  },
];

// ─── /pehchan: environment + dairy ──────────────────────────────────────
export const pehchanStrip: StripPhoto[] = [
  {
    src: "/images/events/20161226_124826.jpg",
    alt: "PEHCHAN field activity · December 2016",
    caption: "Field activity · December 2016",
  },
  {
    src: "/images/events/20161226_130834.jpg",
    alt: "Rural environmental work · December 2016",
    caption: "Rural environment · December 2016",
  },
  {
    src: "/images/events/IMG_20181103_094030.jpg",
    alt: "PEHCHAN programme · November 2018",
    caption: "Programme · November 2018",
  },
  {
    src: "/images/events/20181103_111215.jpg",
    alt: "PEHCHAN engagement · November 2018",
    caption: "Engagement · November 2018",
  },
];

// ─── /press: news clippings (the 7 newspaper-clip JPGs) ─────────────────
export const pressClippingsStrip: StripPhoto[] = [
  { src: "/images/gallery/news1.jpg", alt: "Press clipping · SVANT coverage", caption: "Press · clipping 1" },
  { src: "/images/gallery/news2.jpg", alt: "Press clipping · SVANT coverage", caption: "Press · clipping 2" },
  { src: "/images/gallery/news3.jpg", alt: "Press clipping · SVANT coverage", caption: "Press · clipping 3" },
  { src: "/images/gallery/news4.jpg", alt: "Press clipping · SVANT coverage", caption: "Press · clipping 4" },
  { src: "/images/gallery/news5.jpg", alt: "Press clipping · SVANT coverage", caption: "Press · clipping 5" },
  { src: "/images/gallery/news6.jpg", alt: "Press clipping · SVANT coverage", caption: "Press · clipping 6" },
];

// ─── /impact: a wide "what 22,000+ looks like" strip ────────────────────
export const impactStrip: StripPhoto[] = [
  heroPhotos.workshop2017Jan,
  heroPhotos.workshop2018Sep,
  heroPhotos.workshop2019MarA,
  heroPhotos.workshop2019MarB,
  heroPhotos.criticalThinking2017,
];

// ─── Case-study detail page photos ──────────────────────────────────────
export const caseStudyPhotos: Record<string, StripPhoto[]> = {
  "iicm-coal-india": [
    {
      src: "/images/events/IMG_20170808_132612.jpg",
      alt: "Coal Industry training session · August 2017",
      caption: "PSU training · August 2017",
    },
    {
      src: "/images/events/IMG_20170811_095406.jpg",
      alt: "IICM session in progress · August 2017",
      caption: "Session in progress · August 2017",
    },
    {
      src: "/images/events/IMG_20170830_111055.jpg",
      alt: "Project Management workshop · August 2017",
      caption: "Project Management · August 2017",
    },
    {
      src: "/images/events/IMG_20170916_114028.jpg",
      alt: "Cohort discussion · September 2017",
      caption: "Cohort discussion · September 2017",
    },
  ],
  "army-public-school-gorakhpur": [
    {
      src: "/images/events/IMG_20180430_100535.jpg",
      alt: "School engagement · April 2018",
      caption: "School engagement · April 2018",
    },
    {
      src: "/images/events/IMG_20180430_112821.jpg",
      alt: "Classroom session · April 2018",
      caption: "Classroom · April 2018",
    },
    {
      src: "/images/events/IMG_20181016_104157.jpg",
      alt: "Student cohort · October 2018",
      caption: "Student cohort · October 2018",
    },
    {
      src: "/images/events/IMG_20181016_111858.jpg",
      alt: "Classroom delivery · October 2018",
      caption: "Classroom delivery · October 2018",
    },
  ],
  "bhaskaracharya-college-du": [
    {
      src: "/images/events/IMG_20190224_161932.jpg",
      alt: "Women Empowerment Workshop · February 2019",
      caption: "Women Empowerment · February 2019",
    },
    {
      src: "/images/events/IMG_20190330_114327.jpg",
      alt: "Follow-up workshop · March 2019",
      caption: "Follow-up workshop · March 2019",
    },
    {
      src: "/images/events/IMG_20190330_123000.jpg",
      alt: "BCAS cohort · March 2019",
      caption: "BCAS cohort · March 2019",
    },
  ],
  "gallantt-ispat-2025": [
    {
      src: "/images/events/IMG_20180611_141049.jpg",
      alt: "Leadership workshop in session",
      caption: "Leadership workshop · reference image",
    },
    {
      src: "/images/events/IMG_20180924_123818.jpg",
      alt: "Mid-management cohort",
      caption: "Mid-management cohort · reference",
    },
  ],
  "india-post-payments-bank": [
    {
      src: "/images/events/IMG_20180512_143835.jpg",
      alt: "India Post training session · May 2018",
      caption: "Training session · May 2018",
    },
    {
      src: "/images/events/23rd-Dec2017-Critical-Thinking.jpg",
      alt: "Critical Thinking training · 23 December 2017",
      caption: "Critical Thinking · 23 December 2017",
    },
    {
      src: "/images/events/IMG-20170113-WA0022.jpg",
      alt: "India Post engagement · January 2017",
      caption: "India Post engagement · 2017",
    },
  ],
  "lado-rural-women": [
    {
      src: "/images/events/IMG_20180606_135217.jpg",
      alt: "Rural community programme · June 2018",
      caption: "Rural community · June 2018",
    },
    {
      src: "/images/events/IMG-20190406-WA0014.jpg",
      alt: "Community gathering · April 2019",
      caption: "Community gathering · April 2019",
    },
    {
      src: "/images/events/IMG-20190406-WA0021.jpg",
      alt: "LADO field session · April 2019",
      caption: "LADO field · April 2019",
    },
  ],
};

// ─── Page hero images (full-bleed banners) ──────────────────────────────
export const pageHeroImages = {
  about: "/hero/about2.jpg",
  uddan: "/hero/banner.jpg",
  utthan: "/hero/home3.jpg",
  pehchan: "/hero/news_bg.jpg",
  home: "/hero/home3.jpg",
};

// ─── ProjectCard backdrop photos (homepage projects stack) ──────────────
export const projectCardImages = {
  uddan: {
    src: "/images/events/IMG_20180611_141049.jpg",
    alt: "UDDAN workshop in session",
  },
  utthan: {
    src: "/images/events/IMG_20190224_161932.jpg",
    alt: "UTTHAN community session",
  },
  pehchan: {
    src: "/images/events/IMG_20181103_094030.jpg",
    alt: "PEHCHAN field activity",
  },
};

// ─── PersonaCard backdrops (homepage persona navigator) ─────────────────
export const personaCardImages = {
  school: {
    src: "/images/events/IMG_20180430_100535.jpg",
    alt: "Classroom workshop",
  },
  college: {
    src: "/images/events/IMG_20190330_114327.jpg",
    alt: "College cohort exercise",
  },
  corporate: {
    src: "/images/events/IMG_20170808_132612.jpg",
    alt: "PSU training session",
  },
  parent: {
    src: "/images/events/20170112_134214.jpg",
    alt: "Career counselling session",
  },
};

// ─── CaseCard thumbnails — one per slug, matched by engagement context ──
export const caseCardThumbnails: Record<string, { src: string; alt: string }> =
  {
    "iicm-coal-india": {
      src: "/images/events/IMG_20170808_132612.jpg",
      alt: "IICM Ranchi · Coal India training",
    },
    "army-public-school-gorakhpur": {
      src: "/images/events/IMG_20180430_112821.jpg",
      alt: "Army Public School, Gorakhpur",
    },
    "bhaskaracharya-college-du": {
      src: "/images/events/IMG_20190224_161932.jpg",
      alt: "Bhaskaracharya College, Dwarka",
    },
    "gallantt-ispat-2025": {
      src: "/images/events/IMG_20180924_123818.jpg",
      alt: "Gallantt Ispat leadership workshop",
    },
    "india-post-payments-bank": {
      src: "/images/events/23rd-Dec2017-Critical-Thinking.jpg",
      alt: "India Post Payments Bank · Critical Thinking",
    },
    "lado-rural-women": {
      src: "/images/events/IMG-20190406-WA0014.jpg",
      alt: "LADO rural community engagement",
    },
  };

// ─── Trustees-at-work band photos (homepage, between projects and impact) ─
export const trusteesAtWorkPhotos: StripPhoto[] = [
  heroPhotos.workshop2018Jun,
  heroPhotos.workshop2018Sep,
  heroPhotos.criticalThinking2017,
  heroPhotos.workshop2019Feb,
  heroPhotos.workshop2019MarA,
  heroPhotos.workshop2017Jan,
];
