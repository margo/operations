/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
// The guide follows the member journey: before you join, joining, onboarding.
// Governance and reference material follow. The "Next" and "Previous" links at
// the foot of each page use this order.
const sidebars = {
  guide: [
    'getting-started',
    {
      type: 'category',
      label: '1 · Discover',
      collapsed: true,
      items: ['discover'],
    },
    {
      type: 'category',
      label: '2 · Before you join',
      collapsed: true,
      items: [
        'onboarding/membership-levels',
        'membership-agreement/index',
        'membership-agreement/intellectual-property',
      ],
    },
    {
      type: 'category',
      label: '3 · Joining',
      collapsed: true,
      items: [
        'onboarding/joining',
        'membership-agreement/what-you-sign',
        {
          type: 'category',
          label: 'The agreement in detail',
          collapsed: true,
          items: [
            'membership-agreement/membership-agreement-form',
            'membership-agreement/project-charter',
            'membership-agreement/working-group-charters',
            'membership-agreement/appendix-c-non-member',
            'membership-agreement/sponsorship-agreement',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: '4 · Onboarding',
      collapsed: true,
      items: ['onboarding/after-joining'],
    },
    {
      type: 'category',
      label: '5 · Collaboration',
      collapsed: true,
      items: ['onboarding/technical-orientation', 'onboarding/working-in-github'],
    },
    {
      type: 'category',
      label: 'How Margo is governed',
      collapsed: true,
      items: ['governance/agreement-at-a-glance', 'governance/overview', 'governance/working-groups', 'governance/decision-making'],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsed: true,
      items: ['reference/faq', 'reference/glossary', 'reference/open-questions'],
    },
  ],
};

module.exports = sidebars;
