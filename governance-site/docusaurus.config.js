// @ts-check

const SITE = 'https://margo.org';
const LOGO_WHITE = 'img/margo_white.svg';
const FAVICON = 'img/favicon.ico';

// Published into the margo/operations GitHub Pages site (operations.margo.org),
// at the path the margo.org Governance link already points to. The rest of the
// operations site is untouched. Override with SITE_URL / BASE_URL if needed.
const SITE_URL = process.env.SITE_URL || 'https://operations.margo.org';
const BASE_URL = process.env.BASE_URL || '/margo-overview/governance/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Margo: Governance and Membership',
  tagline: 'How Margo is governed, what members sign, and how to get started',
  favicon: FAVICON,

  url: SITE_URL,
  baseUrl: BASE_URL,
  organizationName: 'margo',
  projectName: 'operations',
  trailingSlash: true,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/margo/operations/edit/main/governance-site/',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: [
            require.resolve('@fontsource/ibm-plex-sans/400.css'),
            require.resolve('@fontsource/ibm-plex-sans/500.css'),
            require.resolve('@fontsource/ibm-plex-sans/600.css'),
            require.resolve('@fontsource/ibm-plex-sans/700.css'),
            require.resolve('@fontsource/ibm-plex-mono/400.css'),
            './src/css/custom.css',
          ],
        },
      }),
    ],
  ],

  clientModules: [require.resolve('./src/clientModules/openSearchMatches.js')],

  // Site search, built at compile time: no external service needed.
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        indexDocs: true,
        indexPages: true,
        indexBlog: false,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
        searchResultContextMaxLength: 60,
        explicitSearchResultPath: true,
        searchBarShortcutHint: false,
      },
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Pages merged in the December 2026 consolidation keep working at their old addresses.
        redirects: [
          {from: '/docs/governance/steering-committee', to: '/docs/governance/overview'},
          {from: '/docs/membership-agreement/appendix-a-governance', to: '/docs/membership-agreement/working-group-charters'},
          {from: '/docs/membership-agreement/appendix-b-ip-options', to: '/docs/membership-agreement/working-group-charters'},
        ],
      },
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/margo_white.svg',
      colorMode: {defaultMode: 'light', respectPrefersColorScheme: true},
      docs: {sidebar: {hideable: true, autoCollapseCategories: true}},
      tableOfContents: {minHeadingLevel: 2, maxHeadingLevel: 3},
      navbar: {
        logo: {alt: 'Margo home', src: LOGO_WHITE},
        title: 'Operations',
        items: [
          {to: '/docs/discover', label: 'About Margo', position: 'left', activeBaseRegex: '/docs/discover'},
          {to: '/docs/onboarding/membership-levels', label: 'Before you join', position: 'left', activeBaseRegex: '/docs/(onboarding/membership-levels|membership-agreement/?$|membership-agreement/intellectual-property)'},
          {to: '/docs/onboarding/joining', label: 'Joining', position: 'left', activeBaseRegex: '/docs/(onboarding/joining|membership-agreement/(what-you-sign|membership-agreement-form|project-charter|working-group-charters|sponsorship-agreement|appendix-c))'},
          {to: '/docs/onboarding/after-joining', label: 'Onboarding', position: 'left', activeBaseRegex: '/docs/onboarding/after-joining'},
          {to: '/docs/onboarding/technical-orientation', label: 'Collaboration', position: 'left', activeBaseRegex: '/docs/onboarding/(technical-orientation|working-in-github)'},
          {to: '/docs/governance/agreement-at-a-glance', label: 'Governance', position: 'left', activeBaseRegex: '/docs/governance/'},
          {to: '/docs/reference/faq', label: 'FAQ', position: 'left'},
          {href: `${SITE}/about/members/join/`, label: 'Become a Member', position: 'right', className: 'navbar-cta'},
          {href: 'https://github.com/margo', position: 'right', className: 'header-github-link', 'aria-label': 'Margo on GitHub'},
        ],
      },
      footer: {
        style: 'dark',
        logo: {alt: 'Margo', src: LOGO_WHITE, href: SITE, width: 150},
        links: [
          {
            title: 'Operations',
            items: [
              {label: 'Governance overview', to: '/docs/governance/overview'},
              {label: 'Steering Committee', to: '/docs/governance/overview#steering-committee'},
              {label: 'Technical Working Group', to: '/docs/governance/working-groups'},
              {label: 'Decision making', to: '/docs/governance/decision-making'},
            ],
          },
          {
            title: 'Membership',
            items: [
              {label: 'Levels and fees', to: '/docs/onboarding/membership-levels'},
              {label: 'The Membership Agreement', to: '/docs/membership-agreement'},
              {label: 'How joining and signing work', to: '/docs/onboarding/joining'},
              {label: 'Page-by-page walkthrough', to: '/docs/membership-agreement/what-you-sign'},
              {label: 'After you join', to: '/docs/onboarding/after-joining'},
              {label: 'FAQ', to: '/docs/reference/faq'},
            ],
          },
          {
            title: 'Margo',
            items: [
              {label: 'margo.org', href: SITE},
              {label: 'Documentation', href: 'https://docs.margo.org/'},
              {label: 'Operations', href: 'https://operations.margo.org/'},
              {label: 'GitHub', href: 'https://github.com/margo'},
              {label: 'Trademark policy', href: 'https://jointdevelopment.org/policies/trademark-policy/'},
            ],
          },
        ],
        copyright: `Joint Development Foundation Projects, LLC, Margo Series. This guidance explains the Margo Membership Agreement; it is not legal advice and the executed agreement governs.`,
      },
      prism: {},
    }),
};

module.exports = config;
