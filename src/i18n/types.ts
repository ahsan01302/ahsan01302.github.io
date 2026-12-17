/**
 * Shape of every piece of text on the site. `en.ts` and `ar.ts` both satisfy
 * it, so `astro check` fails if a translation is missing.
 * Facts that do not change between languages (links, tech names, dates in
 * digits) live in `src/data/` instead.
 */
export type Lang = 'en' | 'ar';

export interface Card {
  title: string;
  description: string;
  details: string[];
  format: string;
}

export interface Job {
  when: string;
  tag: string;
  role: string;
  org: string;
  points: string[];
}

export interface Content {
  meta: { title: string; description: string; ogAlt: string; personTitle: string };
  nav: { home: string; experience: string; projects: string; contact: string; resume: string; menuOpen: string; menuClose: string; main: string; themeDark: string; themeLight: string; theme: string; switchLang: string; skip: string };
  footer: { tagline: string; explore: string; reach: string; location: string; credit: string };
  common: { contactMe: string; downloadResume: string; viewCode: string; viewProjects: string; allProjects: string; pdfPages: string };

  home: {
    eyebrow: string;
    title: string;
    subtitle: string;
    asideTitle: string;
    aside: string[];
    asideNote: string;
    stats: { value: string; label: string }[];
    statsLabel: string;
    whatEyebrow: string;
    whatTitle: string;
    whatSubtitle: string;
    services: Card[];
    stackLabel: string;
    resultQuote: string;
    resultBy: string;
    resultNote: string;
    milestonesEyebrow: string;
    milestonesTitle: string;
    milestonesSubtitle: string;
    milestones: { tag: string; when: string; title: string; text: string }[];
    featuredEyebrow: string;
    featuredTitle: string;
    featuredSubtitle: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaText: string;
  };

  experience: {
    title: string;
    description: string;
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    storyTitle: string;
    story: string[];
    shortTitle: string;
    short: string[];
    valuesEyebrow: string;
    valuesTitle: string;
    values: { title: string; description: string }[];
    careerEyebrow: string;
    careerTitle: string;
    jobs: Job[];
    showMore: string;
    certEyebrow: string;
    certTitle: string;
    certs: { title: string; by: string; meta: string; view: string; close: string; open: string; frameTitle: string }[];
    skillsEyebrow: string;
    skillsTitle: string;
    skillGroups: string[];
    spoken: string;
  };

  projects: {
    title: string;
    description: string;
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    filterLabel: string;
    filters: { all: string; work: string; open: string };
    items: Card[];
    ctaEyebrow: string;
    ctaTitle: string;
    ctaText: string;
  };

  contact: {
    title: string;
    description: string;
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    findTitle: string;
    labels: { email: string; linkedin: string; github: string; resume: string; location: string; workMode: string };
    workMode: string;
    copy: string;
    copied: string;
    notice: string;
    formTitle: string;
    name: string;
    namePh: string;
    yourEmail: string;
    company: string;
    companyPh: string;
    topic: string;
    topics: string[];
    message: string;
    messagePh: string;
    help: string;
    send: string;
    opening: string;
  };

  notFound: { title: string; description: string; eyebrow: string; heading: string; text: string; home: string };
}
