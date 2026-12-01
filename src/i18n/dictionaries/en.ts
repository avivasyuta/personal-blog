export const en = {
  site: {
    title: 'Aleksei Ivasiuta | Senior Software Engineer',
    titleTemplate: '%s | Aleksei Ivasiuta',
    role: 'Senior Software Engineer',
    description: (location: string) => `Aleksei Ivasiuta, Senior Software Engineer from ${location}`,
    shortDescription: (location: string) => `Senior Software Engineer from ${location}`,
    footer: 'Designed and coded by Aleksei Ivasiuta',
  },
  ui: {
    nav: { about: 'About', projects: 'Projects', blog: 'Blog' },
    navLabel: 'Main',
    language: 'Language',
    cv: 'CV',
    present: 'Present',
    closeModal: 'Close modal',
    closeModalBackdrop: 'Close modal backdrop',
    close: 'Close',
  },
  home: {
    greeting: {
      badge: 'Software Engineer',
      hi: 'Hi, I’m',
      name: 'Aleksei',
      intro:
        'I build fast, accessible and good-looking products with React, Node.js and Go. Ten years in, and it still feels like something new.',
      available: 'Available for new opportunities',
      downloadCv: 'Download my CV',
      portraitAlt: 'Aleksei Ivasiuta',
    },
    projects: {
      label: 'Projects',
      title: 'Things I build on my own',
      allProjects: 'All projects',
    },
    about: {
      label: 'About',
      title: 'A little bit about me',
      photoAlt: 'Fullpose of Aleksei Ivasiuta',
      paragraphs: [
        "I'm a developer who genuinely loves what he does. Over 10 years in and I still get that spark when starting a new project or solving a tricky problem. I work primarily with React, Node.js, and Go, building things that are fast, look great, and actually work well for real people.",
        "When I'm not coding, you'll probably find me exploring new tools and technologies, tinkering with side projects, or traveling the world. I've visited 20+ countries and counting. I'm a firm believer that the best developers are the ones who never stop being curious.",
        "I care a lot about the details: clean code, smooth animations, pixel-perfect layouts. The kind of stuff users might not consciously notice, but definitely feel. That's what makes the difference between something good and something great.",
      ],
      stats: {
        experience: 'Years of experience',
        technologies: 'Technologies',
        coffee: 'Cups of coffee',
      },
    },
    experience: {
      label: 'Career',
      title: 'Work experience',
    },
    skills: {
      label: 'Tech stack',
      title: 'Skills & technologies',
    },
    contacts: {
      label: 'Get in touch',
      title: 'Looking for a developer or want to connect?',
    },
    social: {
      linkedin: "Aleksei's LinkedIn profile",
      github: "Aleksei's GitHub profile",
      instagram: "Aleksei's Instagram profile",
    },
  },
  projects: {
    metaTitle: 'Projects',
    metaDescription:
      'Apps and developer tools by Aleksei Ivasiuta: Mockiato, an open source Chrome extension for mocking APIs, Meetbell, full-screen meeting alerts for macOS, and Booply, a pet health tracker for iOS.',
    heading: 'My projects',
    carouselLabel: 'Projects',
    chooseProject: 'Choose a project',
    explore: (name: string) => `Explore ${name}`,
  },
  blog: {
    metaTitle: 'Blog',
    metaDescription:
      'Step-by-step LeetCode problem solutions and data structure deep dives, with TypeScript code and time and space complexity analysis.',
    badge: 'Blog',
    title: 'Algorithms, step by step',
    intro:
      'LeetCode problems and data structures, solved in TypeScript with the reasoning, the code and the time and space complexity.',
    searchPlaceholder: 'Search posts...',
    complexity: 'Complexity',
    tags: 'Tags',
    clearAll: 'Clear all',
    noPosts: 'No posts found',
    fetchError: 'Failed to fetch posts',
    complexities: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
    post: {
      notFound: 'Post Not Found',
      allPosts: 'All posts',
      difficulty: 'Difficulty',
      author: 'Author',
      published: 'Published',
      topics: 'Topics',
      openOnLeetCode: 'Open on LeetCode',
      onThisPage: 'On this page',
      // Posts are written in English only, so other languages say so above the text
      contentLanguageNote: null as string | null,
    },
  },
  mockiato: {
    metaDescription:
      'Mockiato is a free, open source Chrome extension for mocking API responses. Set custom body, status code, headers and delay without a backend or proxy.',
    platform: 'Chrome extension',
    logoAlt: 'Mockiato extension logo',
    tagline: 'Mock any API response right in your browser.',
    description:
      'An open source Chrome extension for frontend developers. Intercept outgoing requests in real time and replace them with your own responses, no backend required.',
    facts: ['Chrome extension', 'Free and open source', 'No proxy or config files'],
    install: 'Install extension',
    sourceCode: 'Source code',
    gallery: [
      { alt: 'Mockiato response mocks grouped into collections', title: 'Response Mocks' },
      { alt: 'Mockiato mock editor with URL, method, status code and delay', title: 'Mock Settings' },
      { alt: 'Mockiato mock editor with a JSON response body', title: 'Response Body' },
      { alt: 'Mockiato mock editor with response headers', title: 'Response Headers' },
      { alt: 'Mockiato request headers list', title: 'Request Headers' },
      { alt: 'Mockiato form for adding a request header to a specific URL', title: 'Request Header Settings' },
    ],
    features: [
      {
        title: 'Replace any response with your own',
        description:
          'Match requests by URL (regular expressions supported) and HTTP method, then return the body, status code, headers and delay you need. Test error states and slow networks without touching the backend.',
      },
      {
        title: 'Add headers to outgoing requests',
        description:
          'Attach or override headers on the fly to test authentication, feature flags, localization or CORS behavior.',
      },
      {
        title: 'Works right in the browser',
        description:
          'No proxy servers, config files or CLI tools. Install the extension and see which requests are mocked straight away.',
      },
    ],
    whatYouCanDo: 'What you can do',
    galleryTitle: 'Gallery',
    galleryDescription:
      'Create rules, manage mocks, and test headers directly in the browser. Click a screenshot to enlarge it.',
    openImage: (title: string) => `Open image in modal: ${title}`,
    enjoyingTitle: 'Enjoying Mockiato?',
    enjoyingDescription: 'A quick review helps other developers find it, and sponsorship keeps it growing.',
    rate: 'Rate extension',
    sponsor: 'Sponsor on GitHub',
  },
  meetbell: {
    metaDescription: 'A macOS menu bar app that reminds you about meetings with a full-screen alert.',
    platform: 'macOS app',
    logoAlt: 'Meetbell app icon',
    tagline: 'A full-screen reminder for every meeting on your Mac.',
    description:
      'Meetbell sits in the menu bar with your agenda and a countdown to the next meeting. When it is time, it covers the screen so the reminder cannot hide behind other windows.',
    facts: ['macOS 14 Sonoma or later', 'Free', 'No data collected'],
    downloadOnThe: 'Download on the',
    privacyPoints: { accounts: 'No accounts', analytics: 'No analytics', servers: 'No servers' },
    steps: [
      {
        title: 'Grant calendar access',
        description: 'Allow Meetbell to read your calendars and pick the ones you want to follow.',
      },
      {
        title: 'Keep an eye on the menu bar',
        description: 'Your agenda for the day lives behind the bell icon, with a countdown to the next meeting.',
      },
      {
        title: 'Join on time',
        description: 'A full-screen reminder appears before each meeting. Join the call or dismiss it in one click.',
      },
    ],
    features: [
      {
        title: 'Join the call from the reminder',
        description: (services: string) =>
          `If the event has a video call link, the reminder shows a join button. Works with ${services}.`,
      },
      {
        title: 'Follow only the calendars that matter',
        description: () =>
          'Meetbell reads the calendars already connected to your Mac: iCloud, Google, Exchange and others. Turn off the ones you do not want to be reminded about, like birthdays or a shared family calendar.',
      },
      {
        title: 'Keep the next meeting in the menu bar',
        description: () =>
          'Show the next event and the time until it starts right next to the bell, and let Meetbell launch when you log in.',
      },
      {
        title: 'Decide when the reminder appears',
        description: () =>
          'Show the reminder right at the start or a few minutes earlier, and pick the sound that plays with it. The alert covers every connected display.',
      },
    ],
    tryIt: 'Try it',
    tryItDescription:
      'Click the bell in the menu bar to open the agenda, then show the reminder the way it covers your screen.',
    setUp: 'Set it up the way you work',
    howItWorks: 'How it works',
    privacyTitle: 'Nothing leaves your Mac',
    privacyDescription:
      'Meetbell has no accounts, analytics or servers. Your calendar is read on your device and stays there.',
    readPrivacy: 'Read the privacy policy',
    feedbackTitle: 'Questions or feedback?',
    feedbackDescription: 'Found a bug or have an idea for Meetbell? Write to me, I read every message.',
  },
  meetbellPrivacy: {
    title: 'Meetbell Privacy Policy',
    metaDescription:
      'Meetbell does not collect, store on any server, share, or sell your data. Everything stays on your Mac.',
    back: 'Back to Meetbell',
    effectiveDate: 'Effective date: October 28, 2026',
  },
};

export type Dictionary = typeof en;
