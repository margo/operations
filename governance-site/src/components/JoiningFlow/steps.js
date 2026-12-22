// The nine steps of joining Margo. Edit the text here; the home page and the
// joining page pick it up. "actor" must be one of the keys in ACTORS.
// Roles are used rather than names so the page stays correct when people change.

export const ACTORS = {
  org: {label: 'Applicant organisation'},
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

export const STEPS = [
  {
    title: 'Review the agreement and benefits',
    actor: 'org',
    summary: 'Download the non-executable agreement and choose a level.',
    todo: [
      'Download the non-executable Membership Agreement and share it, with this guide, with your legal team.',
      'Compare the membership levels, benefits and fees on margo.org.',
      'Identify the authorised signatory who will sign for your organisation.',
    ],
    links: [
      {label: 'Download the agreement (PDF)', to: LINKS.agreementPdf},
      {label: 'Membership benefits', to: LINKS.benefits},
      {label: 'Agreement guide', to: MA},
    ],
  },
  {
    title: 'Start your journey: apply in LFX',
    actor: 'org',
    summary: 'Complete the LFX AutoJoin application for Margo.',
    todo: [
      'Complete the AutoJoin application in the LFX enrolment tool, selecting Steering, General or Contributor.',
      'Name the authorised signatory, billing contact and primary technical contact.',
      'Steering and General: Linux Foundation membership (Silver or above) is added if you do not already hold it.',
    ],
    links: [
      {label: 'Start your journey now', to: LINKS.startJourney},
      {label: 'Levels and fees', to: '/docs/onboarding/membership-levels'},
    ],
  },
  {
    title: 'Application reviewed',
    actor: 'pm',
    summary: 'The Margo PM reviews the application.',
    todo: [
      'The application is checked for completeness and the chosen level.',
      'Approval triggers the Membership Agreement to be issued for signature.',
    ],
    links: [],
  },
  {
    title: 'Agreement sent to your signatory',
    actor: 'mo',
    summary: 'DocuSign envelope sent to the nominated signatory.',
    todo: [
      'The Membership Agreement is sent by DocuSign to the signatory named in the application.',
      'Steering and General: the Project Sponsorship Agreement (and, if needed, Linux Foundation membership) is included.',
    ],
    links: [{label: 'What you sign', to: `${MA}/what-you-sign`}],
  },
  {
    title: 'Signatory signs',
    actor: 'org',
    summary: 'Signed as is, by a person authorised to bind your organisation.',
    todo: [
      'Membership Agreement, Page 1 of 2 (PDF p. 2): complete any DocuSign field.',
      'Membership Agreement, Page 2 of 2 (PDF p. 3): enter the membership level, complete the Member block and sign.',
      'Steering and General: Sponsorship Agreement, Page 2 of 2 (PDF p. 19): sign.',
      'The agreement is signed as is: edits, riders and side letters are not accepted.',
    ],
    links: [
      {label: 'Page-by-page walkthrough', to: `${MA}/what-you-sign`},
      {label: 'Signature checklist', to: `${MA}/what-you-sign#signature-checklist`},
      {label: 'Why signed as is', to: `${MA}#signed-as-is`},
    ],
  },
  {
    title: 'Margo Chair countersigns',
    actor: 'chair',
    summary: 'The Chair signs for the Project.',
    todo: [
      'DocuSign routes the signed agreement to the Margo Chair, who countersigns for Joint Development Foundation Projects, LLC, Margo Series.',
      'Your one-year term starts on the date of countersignature.',
    ],
    links: [{label: 'Term and renewal', to: `${MA}/project-charter#pc-8`}],
  },
  {
    title: 'Fully executed: PM notified',
    actor: 'mo',
    summary: 'The Linux Foundation and the Margo PM are notified.',
    todo: [
      'Once fully executed, a notification goes to the Linux Foundation and the Margo PM.',
      'Paying levels are invoiced; the fee is due within 30 days.',
    ],
    links: [{label: 'Sponsorship terms', to: `${MA}/sponsorship-agreement`}],
  },
  {
    title: 'Onboarding starts',
    actor: 'pm',
    summary: 'The Margo PM welcomes your organisation.',
    todo: [
      'Welcome email with the onboarding steps for your people.',
      'Your logo is added to the members page; Steering Members are added to the Steering Committee.',
      'Your organisation nominates a CLA Manager to authorise contributors in LFX EasyCLA.',
    ],
    links: [
      {label: 'After you join', to: '/docs/onboarding/after-joining'},
      {label: 'EasyCLA', to: `${MA}/intellectual-property#easycla`},
    ],
  },
  {
    title: 'Participants get access',
    actor: 'org',
    summary: 'Each person registers and joins the Working Groups.',
    todo: [
      'Each participant registers, accepts the GitHub invitation and creates a Linux Foundation ID.',
      'Joining a Working Group binds your organisation to that Working Group Charter.',
    ],
    links: [
      {label: 'After you join', to: '/docs/onboarding/after-joining'},
      {label: 'Working Groups', to: '/docs/governance/working-groups'},
    ],
  },
];
