import type { Dictionary } from './th';

/**
 * English strings (secondary language).
 *
 * Owner-confirmed: the school name "Bansamyaek School" (2026-12-11).
 * Translated by the developer and listed for owner review in docs/design/PHASE3_LANDING_PROPOSAL.md §10:
 * slogan, philosophy meaning, affiliation, department names, footer tagline.
 * Names of people and the postal address are not translated or romanised.
 */
const en: Dictionary = {
  meta: {
    siteName: 'Bansamyaek School, Ko Chan District',
    homeTitle: 'Bansamyaek School, Ko Chan District, Chon Buri | โรงเรียนบ้านสามแยก',
    description:
      'Bansamyaek School is a public school in Ko Chan District, Chon Buri, teaching kindergarten 1 to primary 6. News, public information (ITA), activities and contact details.',
    logoAlt: 'Bansamyaek School',
  },
  common: {
    schoolName: 'Bansamyaek School',
    schoolNameAlt: 'โรงเรียนบ้านสามแยก',
    logoAlt: 'Bansamyaek School emblem',
    skipToContent: 'Skip to main content',
    newTab: '(opens in a new tab)',
    loading: 'Loading…',
    viewAll: 'View all',
  },
  header: {
    navLabel: 'Main menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    darkTitle: 'Dark mode',
    lightTitle: 'Light mode',
    languageLabel: 'Choose language',
    contactLinks: 'Contact',
    itaShort: 'ITA public information',
  },
  nav: {
    home: 'Home',
    about: 'About',
    news: 'News',
    staff: 'Staff',
    ita: 'ITA',
    gallery: 'Gallery',
    eLearning: 'E-Learning',
    contact: 'Contact',
  },
  footer: {
    tagline: 'Quality education that develops learners to international standards, rooted in Thai identity.',
    contactHeading: 'Contact',
    location: 'Ko Chan District, Chon Buri',
    servicesHeading: 'E-Services',
    chon2: 'Chon Buri Primary Educational Service Area Office 2',
    itaLink: 'ITA / Public information',
    privacy: 'Personal data protection policy',
    facebook: 'Bansamyaek School on Facebook',
    youtube: 'Bansamyaek School on YouTube',
  },
  thaiOnly: {
    note: 'The content of this page is available in Thai only.',
    switchLabel: 'Read this page in Thai',
  },
  notFound: {
    title: 'Page not found',
    text: 'The page you are looking for may have been moved, renamed or does not exist on the Bansamyaek School website.',
    home: 'Back to home',
    ita: 'ITA information',
  },
  home: {
    hero: {
      affiliation: 'Chon Buri Primary Educational Service Area Office 2',
      location: 'Ko Chan District, Chon Buri',
      motto: [
        ['Driven by ', 'innovation', ''],
        ['a school that feels like ', 'home', ''],
        ['united with the ', 'community', ''],
        ['raising ', 'learning', ' outcomes'],
        ['toward ', 'future', ' skills'],
      ],
      mottoSeparator: ', ',
      ctaAbout: 'About the school',
      ctaIta: 'Public information (ITA)',
      photoAlt: 'Bansamyaek School students in a classroom',
    },
    quick: {
      label: 'Quick links',
      ita: { title: 'ITA / OIT', text: 'Public disclosure documents O1–\u2060O43 (Thai)' },
      news: { title: 'School news', text: 'Newsletters and announcements (Thai)' },
      eLearning: { title: 'E-Learning', text: 'Online lessons (Thai)' },
      contact: { title: 'Contact us', text: 'Address, map and phone' },
    },
    news: {
      kicker: 'News & notices',
      title: 'Latest school newsletters',
      more: 'All news',
      noticesTitle: 'Official notices',
      procurementBadge: 'Procurement',
      publishedOn: 'Published',
      page: 'Page',
      of: 'of',
      itaTitle: (beYear: string) => `ITA public information ${Number(beYear) - 543} (B.E. ${beYear})`,
      itaMeta: (sections: number, items: number) => `${sections} sections, ${items} items (Thai documents)`,
      empty: 'No news yet.',
      facebookTitle: 'Latest posts on Facebook',
      facebookText: 'News and photos the school posts on its Facebook page (Thai).',
      facebookLoad: 'Show Facebook posts',
      facebookHint: 'The posts load from Facebook when you press the button.',
      facebookOpen: 'Open the Facebook page',
      facebookFrameTitle: 'Latest posts from the Bansamyaek School Facebook page',
    },
    director: {
      kicker: 'School leadership',
      role: 'Director of Bansamyaek School',
      philosophyLabel: 'School philosophy',
      photoAlt: () => 'Director of Bansamyaek School',
    },
    philosophy: {
      pali: 'ปญฺญา นรนํ รตนํ',
      meaning: 'Wisdom is the jewel of humankind.',
    },
    about: {
      kicker: 'About the school',
      title: 'Vision, teaching and administration',
      levelsTitle: 'Grade levels',
      levelsValue: 'Kindergarten 1 – Primary 6',
      levelsText: 'Early childhood and primary education',
      visionTitle: 'Vision and mission',
      visionText: 'The school’s goals and direction for sustainable educational success (PDF in Thai).',
      historyTitle: 'School history',
      historyText: 'How Bansamyaek School began and grew to the present day (PDF in Thai).',
      openPdf: 'Open PDF',
      departmentsTitle: 'Administration',
      departments: {
        academic: { title: 'Academic Administration', text: 'Teaching, learning and curriculum' },
        budget: { title: 'Budget Administration', text: 'Transparent budget management' },
        personnel: { title: 'Personnel Administration', text: 'Professional development of staff' },
        general: { title: 'General Administration', text: 'Safe buildings and grounds' },
      },
    },
    activities: {
      kicker: 'School life',
      title: 'Activities',
      more: 'View gallery',
      photoAlt: () => 'School activity at Bansamyaek School',
    },
    achievements: {
      kicker: 'Achievements',
      title: 'Teacher achievements',
      imageAlt: (n: number) => `Teacher achievement, image ${n}`,
    },
    video: {
      kicker: 'School video',
      // Draft for owner review: "โรงเรียนคุณธรรม สพฐ" is an OBEC programme name; the Thai title is shown with it.
      title: 'Video presentation: OBEC Moral School, 2-star level',
      text: 'A video presentation of Bansamyaek School, in Thai. More videos are on the school’s YouTube channel.',
      channel: 'School YouTube channel',
      play: 'Play video',
    },
    visit: {
      kicker: 'Visit us',
      title: 'Contact Bansamyaek School',
      addressLabel: 'Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      directionsLabel: 'Getting here',
      directionsAction: 'Directions in Google Maps',
      socialLabel: 'Follow the school',
      mapTitle: 'Map of Bansamyaek School (Google Maps)',
      mapButton: 'Show map',
      mapHint: 'The map loads from Google when you press the button.',
      mapPlace: 'Ban Sam Yaek, Tha Bun Mi, Ko Chan',
    },
  },
};

export default en;
