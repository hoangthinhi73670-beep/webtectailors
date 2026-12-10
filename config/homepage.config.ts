/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["theme","review"],
    guides: ["web-design","guide","client"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Tailored Web Design Advice',
    heroFallbackDescription: 'Theme reviews and design guides, cut to fit your project.',
    heroCtaText: 'Read The Review',

    featuredEyebrow: 'Recently Fitted',
    featuredTitle: 'Recently Fitted',

    destinationsEyebrow: 'Fabric',
    destinationsTitle: 'Theme & Template Reviews',
    destinationsSubtitle: 'Themes and builders tailored to your project',

    guidesEyebrow: 'Measure Twice',
    guidesTitle: 'Web Design Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Articles',

    emptyStateTitle: 'Taking Measurements',
    emptyStateDescription: 'New design guides are being cut right now.',

    newsletterTitle: 'Cut a Better Website',
    newsletterDescription: 'Design guides and theme reviews for builders',
  },
};
