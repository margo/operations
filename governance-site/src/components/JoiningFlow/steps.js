// The nine steps of joining Margo, in stages 2–4 of the member journey. Edit the text here; the home page and the
// joining page pick it up. "actor" must be one of the keys in ACTORS.
// Roles are used rather than names so the page stays correct when people change.

export const ACTORS = {
  org: {label: 'Joining organisation'},
  pm: {label: 'Margo PM (Linux Foundation)'},
  mo: {label: 'Linux Foundation (DocuSign)'},
  chair: {label: 'Margo Chair'},
};

export const LINKS = {
  agreementPdf: 'pathname:///files/Margo-Membership-Agreement-JDF-5.0.1-Margo-1.0-2024-03-19.pdf',
  benefits: 'https://margo.org/about/members/join/',
  startJourney: 'https://enrollment.lfx.linuxfoundation.org/?project=margo',
};

const MA = '/docs/membership-agreement';

export const STAGES = {
  2: 'Before you join',
  3: 'Joining',
  4: 'Onboarding',
};

export const STEPS = [
  {
    stage: 2,
    title: 'Review the agreement and levels',
    actor: 'org',
    summary: 'Share the non-executable agreement with your legal team and choose a level.',
    todo: [
      'Download the non-executable Membership Agreement and share it, with this guide, with your legal and IP teams.',
      'Compare the membership levels, benefits and fees.',
      'Identify the authorised signatory who will sign for your organisation.',
    ],
    links: [
      {label: 'Download the agreement (PDF)', to: LINKS.agreementPdf},
      {label: 'Levels and fees', to: '/docs/onboarding/membership-levels'},
      {label: 'Understanding the agreement', to: MA},
    ],
  },
  {
    stage: 3,
    title: 'Apply in LFX',
    actor: 'org',
    summary: 'Complete the Margo enrolment form in LFX: about 10–15 minutes.',
    todo: [
      'Open "Start your journey now" and sign in with a Linux Foundation ID.',
      'Confirm your organisation, choose Steering, General or Contributor, and set up billing (say if you need a purchase order).',
      'Name three contacts: the Authorised Signatory, the Primary Contact and the Billing Contact. One person can hold several roles; each needs a corporate email address.',
      'Steering and General: Linux Foundation Silver membership is added if you do not already hold it.',
      'The form does not save progress, so have the details ready before you start.',
    ],
    links: [
      {label: 'Start your journey now', to: LINKS.startJourney},
      {label: 'What to have ready', to: '/docs/onboarding/joining#have-ready'},
    ],
  },
  {
    stage: 3,
    title: 'Application reviewed',
    actor: 'pm',
    summary: 'The Margo PM reviews the application.',
    todo: [
      'The application is checked for completeness and the chosen level.',
      'Approval triggers the agreement to be issued for signature.',
    ],
    links: [],
  },
  {
    stage: 3,
    title: 'Agreement sent by DocuSign',
    actor: 'mo',
    summary: 'The envelope goes to your Authorised Signatory.',
    todo: [
      'The Membership Agreement is sent by DocuSign to the Authorised Signatory named in the application.',
      'Steering and General: the Sponsorship Agreement (and Linux Foundation membership, if needed) is included.',
      'Need a different signatory? Ask before the agreement is countersigned.',
    ],
    links: [{label: 'Page-by-page walkthrough', to: `${MA}/what-you-sign`}],
  },
  {
    stage: 3,
    title: 'Signatory signs',
    actor: 'org',
    summary: 'The three areas, signed as is.',
    todo: [
      'Three areas: ① membership level and ② Member signature block (Membership Agreement, PDF p. 3); ③ Sponsorship Agreement signature (PDF p. 19, Steering and General only).',
      'Enter the full postal address, not just a region or country.',
      'The agreement is signed as is: edits, riders and side letters are not accepted.',
    ],
    links: [
      {label: 'The three areas to sign', to: `${MA}/what-you-sign#three-areas`},
      {label: 'Final checklist', to: `${MA}/what-you-sign#signature-checklist`},
    ],
  },
  {
    stage: 3,
    title: 'Countersigned',
    actor: 'chair',
    summary: 'The Margo Chair signs for the Project.',
    todo: [
      'DocuSign routes the Membership Agreement to the Margo Chair, who countersigns for Joint Development Foundation Projects, LLC, Margo Series.',
      'Steering and General: the Linux Foundation countersigns the Sponsorship Agreement.',
      'Your one-year term starts on the date of countersignature.',
    ],
    links: [{label: 'Term and renewal', to: `${MA}/project-charter#pc-8`}],
  },
  {
    stage: 3,
    title: 'Fully executed',
    actor: 'mo',
    summary: 'The Linux Foundation and the Margo PM are notified; paying levels are invoiced.',
    todo: [
      'A notification goes to the Linux Foundation and the Margo PM.',
      'Steering and General: the Billing Contact receives the invoice; the fee is due within 30 days.',
      'Your contacts can manage the membership in the LFX Organization Dashboard.',
    ],
    links: [{label: 'Fees and invoicing', to: `${MA}/sponsorship-agreement#sa-2`}],
  },
  {
    stage: 4,
    title: 'Welcome and onboarding',
    actor: 'pm',
    summary: 'The Margo PM welcomes your organisation.',
    todo: [
      'Welcome email with the onboarding steps for your people.',
      'Your logo is added to the members page; Steering Members join the Steering Committee.',
      'Your organisation names a CLA Manager to authorise contributors in LFX EasyCLA.',
    ],
    links: [
      {label: 'After you join', to: '/docs/onboarding/after-joining'},
      {label: 'EasyCLA', to: `${MA}/intellectual-property#easycla`},
    ],
  },
  {
    stage: 4,
    title: 'Participants get access',
    actor: 'org',
    summary: 'Each person registers and joins the Technical Working Group.',
    todo: [
      'Each participant registers, accepts the GitHub invitation and creates a Linux Foundation ID.',
      'Joining the Technical Working Group binds your organisation to its charter.',
    ],
    links: [
      {label: 'After you join', to: '/docs/onboarding/after-joining'},
      {label: 'Technical orientation', to: '/docs/onboarding/technical-orientation'},
    ],
  },
];
