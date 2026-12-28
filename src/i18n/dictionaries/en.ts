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
    title: 'Algorithms, step by step',
    intro:
      'LeetCode problems and data structures, solved in TypeScript with the reasoning, the code and the time and space complexity.',
    searchPlaceholder: 'Search posts...',
    complexity: 'Complexity',
    tags: 'Tags',
    tagsSearchPlaceholder: 'Search tags...',
    noTags: 'No tags found',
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
};

export type Dictionary = typeof en;
