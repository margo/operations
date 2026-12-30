---
sidebar_position: 1
title: 'How joining and signing work'
sidebar_label: 'How joining and signing work'
description: 'The nine steps from review to active member, how signing works and what to have ready.'
---

import JoiningFlow from '@site/src/components/JoiningFlow';

<QuickGuide
  who="Your membership lead, Authorised Signatory, and legal and IP teams"
  when="After your legal review, when you are ready to apply"
  goal="A fully executed Membership Agreement, so onboarding can start"
  steps={[
    {text: 'Review the agreement and choose a level.', to: '/docs/membership-agreement', label: 'The agreement'},
    {text: 'Apply in LFX: about 10–15 minutes, naming three contacts.', to: '#have-ready', label: 'Have ready'},
    {text: 'Your signatory signs the three areas by DocuSign.', to: '/docs/membership-agreement/what-you-sign', label: 'Walkthrough'},
    {text: 'The Margo Chair countersigns; the Margo PM starts onboarding.', to: '/docs/onboarding/after-joining', label: 'After you join'},
  ]}
  trouble={[
    'Your legal team wants to change a clause: send questions, not redlines. The agreement is signed as is.',
    'DocuSign went to the wrong person: tell membership@margo.org before the agreement is countersigned.',
    'Purchase order needed: say so in the LFX billing step, and allow for the first-year stub invoice.',
  ]}
  next={{label: 'Page-by-page walkthrough', to: '/docs/membership-agreement/what-you-sign'}}
/>

<JoinLinks />

## How signing works {#how-signing-works}

Signing is steps 4 to 7 below: DocuSign to your Authorised Signatory, signature in the three areas, countersignature by the Margo Chair (and the Linux Foundation for the Sponsorship Agreement), then fully executed.

<SignAreas compact />

<JoiningFlow />

## Have ready {#have-ready}

The LFX form takes about 10–15 minutes and does not save progress. One person can hold several roles; each contact needs a corporate email address.

<Checklist id="have-ready" title="Before you open the LFX form" items={[
  {text: 'Membership level agreed internally (sets what you sign and pay)', to: '/docs/onboarding/membership-levels', label: 'Levels and fees'},
  {text: 'Authorised Signatory: can bind your organisation and its Affiliates (for example a VP, CFO, CEO or General Counsel)'},
  {text: 'Primary Contact: receives official notices, including governance votes'},
  {text: 'Billing Contact, and whether you need a purchase order'},
  {text: 'Legal and IP review complete', to: '/docs/membership-agreement/intellectual-property', label: 'IP'},
  {text: 'Linux Foundation Silver membership (Steering, General): held already, or added in the same application'},
  {text: 'Same legal entity as your Linux Foundation membership, with the full postal address'},
  {text: 'For onboarding: technical lead and CLA Manager; Steering Committee designee (Steering)'},
]} />
