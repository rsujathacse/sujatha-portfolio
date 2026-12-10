// @ts-check
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'I write technical docs that move products from evaluation → adoption → revenue.',
  tagline:
    'Documentation your users trust and AI agents retrieve.',
  favicon: 'img/sujathar.png',
  url: 'https://rsujathacse.github.io',
  // Production builds use '/'. The staging build sets DOCS_BASE_URL to
  // '/sujatha-portfolio/' so it works at rsujathacse.github.io/sujatha-portfolio/.
  baseUrl: process.env.DOCS_BASE_URL || '/',
  // Keep the staging copy out of search results so it never competes with production.
  noIndex: Boolean(process.env.DOCS_BASE_URL),
  trailingSlash: true,   // ← ADD HERE

  organizationName: 'rsujathacse',
  projectName: 'rsujathacse.github.io',

  future: {
    v4: true,
  },


  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Disable default preset docs/blog because we are using multiple docs plugins
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  // Separate doc sections (each tab is independent)
  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'docs',
        path: 'docs/docs',
        routeBasePath: 'docs',
        sidebarPath: './sidebarsDocs.js',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'apis',
        path: 'docs/apis',
        routeBasePath: 'apis',
        sidebarPath: './sidebarsApis.js',
      },
    ],
 
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'aiml',
        path: 'docs/aiml',
        routeBasePath: 'aiml',
        sidebarPath: './sidebarsAiml.js',
      },
    ],

  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      metadata: [
    {
      name: "description",
      content:
        "Senior Technical Writer crafting revenue-driving technical docs.",
    },
  ],

  image: "img/social-card.png",

      colorMode: {
    defaultMode: 'light',
    disableSwitch: true,             // hides the moon icon (toggle) for now. to work on later.
    respectPrefersColorScheme: false // ignores system dark mode for now. to work on later.
},

      navbar: {
        title: 'Sujatha R',
        logo: {
          alt: 'Sujatha R writer image',
          src: '/img/sujathar.png',
        },
        items: [
            {to: '/aiml/intro', label: 'AI/ML Docs', position: 'left'},
            {to: '/docs/intro', label: 'Docs', position: 'left'},
            {to: '/apis/intro', label: 'APIs', position: 'left'},
            {to: '/experience', label: 'Experience', position: 'left'},
            {to: '/talks', label: 'My talks', position: 'left'},
],
      },

footer: {
  style: "dark",
  links: [
    {
      items: [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/rsujathatech/" },
        { label: "GitHub", href: "https://github.com/rsujathacse" },
        { label: "Email", href: "mailto:rsujathacse@gmail.com" },
         { label: `© ${new Date().getFullYear()} Sujatha R`, href: "#" },
      ],
    },
  ],

},




      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['asciidoc'],
      },
    }),
};

export default config;
