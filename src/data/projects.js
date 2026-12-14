const LIVE_SITE = 'https://user-perspective-simulator-production.up.railway.app/';
export const SIGNAL_LIVE = 'https://signal-production-d8d9.up.railway.app/feed';

export const projects = {
  'evil-design': {
    slug: 'evil-design',
    title: 'Evil Design Skill',
    home: {
      description: 'An AI skill for stably generating webpage design preference pairs.',
      tags: [],
      cover: null,
      coverAlt: '',
    },
    page: {
      title: 'Evil Design Skill',
      hero: null,
      meta: [],
      sections: [],
    },
  },

  signal: {
    slug: 'signal',
    title: 'Signal',
    home: {
      description:
        'An intelligence feed that turns AI launches, research, and real-world developer evidence into ranked attention for AI PMs and designers.',
      tags: ['AI Product', 'Information Architecture', 'Product Design'],
      cover: '/assets/Signal/waterfall.jpg',
      coverAlt: 'Signal — Know more, Read less',
    },
    page: {
      title: 'Signal',
      hero: {
        src: '/assets/Signal/Signal%20hero.jpg',
        alt: 'Signal — Know more, Read less',
        className: 'hero-img hero-img-signal',
      },
      meta: [
        { label: 'Time', value: '2026 8' },
        { label: 'Role', value: 'Product Designer' },
        { label: 'Focus', value: 'AI PMs · Designers' },
        { label: 'Status', value: 'Public Release' },
      ],
      metaAction: { label: 'Try ↗', href: SIGNAL_LIVE },
      sections: [],
    },
  },

  'user-os': {
    slug: 'user-os',
    title: 'userOS',
    home: {
      description:
        'A user-perspective simulator that turns a product description into AI-generated user reactions and behavioral insights — pressure-testing ideas before real users speak.',
      tags: ['UX Research', 'AI Product', 'Interaction Design'],
      cover: '/assets/cover/user os.JPG',
      coverAlt: 'userOS',
    },
    page: {
      title: 'userOS',
      hero: {
        src: '/assets/User OS/cover - user OS.png',
        alt: 'userOS — landing page',
        className: 'hero-img hero-img-uos',
      },
      meta: [
        { label: 'Time', value: '2026 6–7' },
        { label: 'Role', value: 'Developer · Product Designer · Interactive Designer' },
        { label: 'Status', value: 'Public Release' },
      ],
      metaAction: { label: 'Try ↗', href: LIVE_SITE },
      sections: [
        {
          type: 'video',
          src: '/assets/User OS/Overall.mp4',
          poster: '/assets/User OS/cover - user OS.png',
        },
        {
          type: 'overview',
          title: 'Overall',
          paragraphs: [
            'User Research OS is an AI-assisted design research workspace that helps product teams think from users\' perspectives before products reach real users.',
            'By combining product context, research evidence, UX frameworks, and AI-powered user simulation, the system transforms scattered research into explainable insights, structured design opportunities, and informed product decisions.',
            'Rather than replacing designers, User Research OS serves as a collaborative thinking partner throughout the research and product design process.',
          ],
        },
        {
          type: 'narrative',
          num: '1',
          heading: 'Inspiration',
          blocks: [
            { p: 'Every product decision begins with an assumption about users.' },
            {
              p: 'Designers conduct interviews, analyze research, and brainstorm ideas to reduce uncertainty. Yet before products reach real users, many decisions still rely on intuition rather than evidence.',
            },
            {
              p: 'While AI has become increasingly effective at organizing information and summarizing research, it rarely supports the reasoning process behind design decisions.',
            },
            { p: 'This led me to ask:' },
            {
              callout:
                'What if AI could help designers think from their users\u2019 perspectives and reduce unnecessary trial and error?',
            },
          ],
        },
        {
          type: 'narrative',
          num: '2',
          heading: 'Insight',
          blocks: [
            { p: 'Understanding users rarely comes from a single source.' },
            {
              p: 'Designers naturally combine different perspectives throughout the design process\u2014from online user voices and existing research to personal observations and imagined user archetypes. However, these perspectives remain disconnected, making it difficult to compare viewpoints and turn them into confident product decisions.',
            },
            {
              p: 'This insight became the foundation of User Research OS: a reasoning workflow that brings together real user voices, AI-simulated perspectives, and designer-curated insights into one structured decision-making process.',
            },
            {
              image: '/assets/User OS/insight.png',
              alt: 'Insight — combining real user voices, simulated perspectives, and designer-curated insights',
              caption:
                'Figure 1 — Insight synthesis: designers combine online user voices, existing research, personal observations, and imagined user archetypes, yet these perspectives remain fragmented and difficult to compare.',
            },
          ],
        },
        {
          type: 'narrative',
          num: '3',
          heading: 'Design Opportunity',
          blocks: [
            { p: 'User understanding shouldn\'t be limited to one source.' },
            {
              p: 'This project investigates how AI can support designers by bringing together multiple forms of evidence—real voices, simulated perspectives, and designer-curated insights—into one transparent reasoning process.',
            },
            {
              p: 'The goal is not simply to generate more feedback, but to expand the breadth of perspectives available to designers and support the entire journey from discovery to actionable product decisions.',
            },
            {
              image: '/assets/User OS/Design opportunity.jpg',
              alt: 'Design Opportunity — expanding perspectives from discovery to actionable product decisions',
              caption:
                'Figure 2 — Design opportunity: mapping how fragmented evidence, disconnected reasoning, and low decision confidence can be addressed by integrating multiple perspectives into transparent, evidence-based product decisions.',
            },
          ],
        },
        { type: 'keyFeatures' },
        { type: 'systemDesign' },
        {
          type: 'narrative',
          num: '6',
          heading: 'Reflection',
          blocks: [
            {
              p: 'User testing highlighted several opportunities for future development.',
            },
            {
              p: 'The current prototype focuses on analyzing product context and simulating user perspectives, but participants suggested expanding the system beyond static interface analysis toward complete user experience simulation. Future versions could allow AI agents to perform real tasks within products, producing insights grounded in actual interaction flows.',
            },
            {
              p: 'Participants also recommended supporting multiple UX evaluation frameworks—including heuristic evaluation, accessibility, and user journeys—rather than relying solely on persona-based reasoning. Finally, improving explainability by linking every insight to its supporting evidence and evaluation lens was seen as essential for building trust in AI-assisted design decisions.',
            },
            {
              p: 'These findings reinforce the project\'s long-term vision: developing User Research OS into a transparent, evidence-based design reasoning system rather than simply another AI content generation tool.',
            },
          ],
        },
      ],
    },
  },

  wearable: {
    slug: 'wearable',
    title: 'Soothe Sleeve',
    home: {
      description:
        'A modular haptic garment that transforms repetitive touch into a calming ritual — wearable technology as emotional care, not efficiency.',
      tags: ['Wearable Computing', 'Embodied Interaction', 'Affective Haptics'],
      cover: '/assets/cover/wearable.JPG',
      coverAlt: 'Soothe Sleeve',
    },
    page: {
      title: 'Soothe Sleeve',
      hero: {
        src: '/assets/cover-wearable.jpg',
        alt: 'Soothe Sleeve — modular haptic wearable system diagram',
        className: 'hero-img hero-img-wearable',
      },
      meta: [
        { label: 'Course', value: 'Wearable' },
        { label: 'School', value: 'NYU Integrated Design & Media' },
        { label: 'Time', value: '2026 4–5' },
        { label: 'Role', value: 'Researcher · Developer · Interaction Designer' },
        { label: 'Tools', value: 'Arduino Nano 33 IoT · Pressure Sensors · Vibration Motors' },
      ],
      sections: [],
    },
  },

  sensory: {
    slug: 'sensory',
    title: 'Inner Weather',
    home: {
      description:
        'An installation that turns live weather data, ambient sound, and movement into a visual portrait of an emotional moment — then mails it to you.',
      tags: ['Interactive Installation', 'Multisensory Experience', 'Generative Media'],
      cover: '/assets/cover/cover-sensory.png',
      coverAlt: 'Inner Weather',
    },
    page: {
      title: 'Inner Weather',
      hero: {
        src: '/assets/cover-sensory.png',
        alt: 'Inner Weather — atmospheric portrait generated from voice, movement, and climate data',
        className: 'hero-img hero-img-wearable',
      },
      meta: [
        { label: 'Course', value: 'Sensory Ecology' },
        { label: 'School', value: 'NYU Integrated Design & Media' },
        { label: 'Year', value: '2025' },
        { label: 'Role', value: 'Interaction Design · Creative Coding · System Design' },
        { label: 'Tools', value: 'p5.js · Weather API · GPT API · Camera · Microphone' },
      ],
      sections: [],
    },
  },

  ideation: {
    slug: 'ideation',
    title: 'Slow Fashion: Rethinking the System',
    home: {
      description:
        'Mapping the structural logic that makes fast fashion inevitable — supply chains, carbon cycles, and the limits of consumer choice.',
      tags: ['Transparency', 'Interaction', 'Sustainable Fashion'],
      cover: '/assets/cover-ideation.jpg',
      coverAlt: 'Slow Fashion: Rethinking the System',
    },
    page: {
      title: 'Slow Fashion: Rethinking the System',
      hero: {
        src: '/assets/ideation/cover-ideation.JPG',
        alt: 'Fast Fashion research spread — supply chain, carbon emissions, greenwashing',
        className: 'hero-img hero-img-ideation',
      },
      meta: [
        { label: 'Course', value: 'Ideation & Prototyping' },
        { label: 'School', value: 'NYU Integrated Design & Media' },
        { label: 'Time', value: '2025 11-12' },
        { label: 'Role', value: 'Researcher · UI/UX Designer' },
        { label: 'Tools', value: 'Figma · Card Sorting · User Interviews' },
      ],
      sections: [],
    },
  },

  undergraduate: {
    slug: 'undergraduate',
    title: 'Silent Sanctuary',
    home: {
      description:
        'A three-look womenswear collection that treats the garment as architecture — a mobile territory the wearer carries with them.',
      tags: ['Fashion Design', 'Spatial Exploration', 'Material Experimentation'],
      cover: '/assets/Silent Sanctuary /ug_group.jpg',
      coverAlt: 'Silent Sanctuary',
    },
    page: {
      title: 'Silent Sanctuary',
      hero: {
        src: '/assets/Silent Sanctuary /ug_group.jpg',
        alt: 'Silent Sanctuary — womenswear collection rendered in a rocky, starlit landscape',
        className: 'hero-img hero-img-ug',
      },
      meta: [
        { label: 'Project', value: 'Graduation Fashion Collection' },
        { label: 'School', value: 'Coventry University × CUZ' },
        { label: 'Year', value: '2024–2025' },
        { label: 'Role', value: 'Fashion Designer · Concept & Construction' },
        { label: 'Tools', value: 'Pattern Cutting · Fabric Modification · Blender · Photoshop' },
      ],
      sections: [],
    },
  },

  synthetic: {
    slug: 'synthetic',
    title: 'Synthetic Ocean School',
    home: {
      description: null,
      tags: [],
      cover: null,
      coverAlt: 'Synthetic Ocean School',
      isVideo: true,
      videoSrc: '/assets/TD/td-final.mp4',
    },
    page: {
      title: 'Synthetic Ocean School',
      hero: null,
      meta: [
        { label: 'School', value: 'NYU Integrated Design & Media' },
        { label: 'Time', value: '2026 4–5' },
        { label: 'Type', value: 'Digital Media' },
        { label: 'Tool', value: 'TouchDesigner' },
        { label: 'Role', value: 'Designer' },
      ],
      sections: [],
    },
  },

  biomaterial: {
    slug: 'biomaterial',
    title: 'Bio Material',
    home: {
      description: null,
      tags: [],
      cover: null,
      coverAlt: 'Bio Material',
      isGalleryBlock: true,
    },
    page: {
      title: 'Bio Material',
      hero: null,
      meta: [
        { label: 'Type', value: 'Bio Material' },
        { label: 'Focus', value: 'Biodegradable & Bio-based Textiles' },
        { label: 'Role', value: 'Designer · Researcher' },
      ],
      sections: [],
    },
  },
};

export const homeWorkSlugs = [
  'evil-design',
  'signal',
  'user-os',
  'wearable',
  'sensory',
  'ideation',
  'undergraduate',
];

export function getProject(slug) {
  return projects[slug] ?? null;
}

export function getProjectPath(slug) {
  return `/work/${slug}`;
}
