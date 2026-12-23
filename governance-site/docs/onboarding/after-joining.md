---
sidebar_position: 3
title: After you join
description: 'Getting each participant access: registration, EasyCLA, LFX and community channels.'
sidebar_label: 'After you join'
---

<Summary>

Onboarding starts when the agreement is fully executed: the Margo PM sends a welcome email to your contacts. Your organisation names a **CLA Manager**, then each person who will take part completes five steps.

</Summary>

<Flow label="Participant onboarding" steps={[
  {title: 'Register', role: 'org', who: 'Each participant', text: 'Registration form; GitHub invite', to: '#1-registers'},
  {title: 'EasyCLA', role: 'org', who: 'Each participant', text: 'Authorised by your CLA Manager', to: '#2-gets-authorised-in-easycla'},
  {title: 'Linux Foundation ID', role: 'org', who: 'Each participant', text: 'For mailing lists and LFX', to: '#3-creates-a-linux-foundation-id'},
  {title: 'Join channels', role: 'org', who: 'Each participant', text: 'Lists, Discourse, GitHub, events', to: '#4-joins-the-channels'},
  {title: 'Get oriented', role: 'org', who: 'Each participant', text: 'Releases, repos, contributing', to: '/docs/onboarding/technical-orientation'},
]} />

## 1. Registers

Complete the **[Margo registration form](https://docs.google.com/forms/d/e/1FAIpQLScB4q9c86zeUIngV-z0HfShSNVsU5whWwcgbyUprfeJWMkp4w/viewform)**. You are added to the TWG and invited to the [Margo GitHub organisation](https://github.com/margo); accept the invitation ([create a GitHub account](https://github.com/signup) if needed). Unsure whether your employer is a member? See [members](https://margo.org/about/members/).

:::warning Registering Joins your organisation
Joining the TWG member list binds your organisation to the TWG Charter and its IP terms ([PC §18.6](../membership-agreement/project-charter.md#pc-18)).
:::

## 2. Gets authorised in EasyCLA

Your CLA Manager authorises you at [easycla.lfx.linuxfoundation.org](https://easycla.lfx.linuxfoundation.org). Check coverage with a trivial pull request on [margo/EasyCLA](https://github.com/margo/EasyCLA). Sign off every commit (`git commit -s`). [Details](../membership-agreement/intellectual-property.md#easycla)

## 3. Creates a Linux Foundation ID

Needed for mailing lists and LFX. [Create an account](https://docs.linuxfoundation.org/lfx/sso/create-an-account/) · [LFX quick start](https://docs.linuxfoundation.org/lfx/my-profile/quick-start-guide)

## 4. Joins the channels

| Channel | For |
| --- | --- |
| [Mailing lists](https://lists.margo.org/g/main) | Announcements and TWG lists (sign in with your LFID; member lists need approval) |
| [Discourse](https://discourse.margo.org/) | Questions and discussion |
| [GitHub](https://github.com/margo) | Specification, sandbox, agendas and minutes |
| [Events](https://margo.org/events/) | Plugfests and meetings |
| [LinkedIn](https://www.linkedin.com/company/margoproject/about/) · [X](https://x.com/Margo_Edge) · [YouTube](https://www.youtube.com/@Margoinitiative) | News |

The [Code of Conduct](../membership-agreement/project-charter.md#pc-15) applies everywhere.

## 5. Gets oriented

Read [Technical orientation](technical-orientation.md): what Margo delivers, release cadence, repositories and how to contribute.

## Remember

<Cards cols={3} items={[
  {icon: '🔓', title: 'Not confidential, not public', text: 'Bring nothing confidential; publish nothing unapproved.', to: '/docs/membership-agreement/project-charter#pc-11'},
  {icon: '🚫', title: 'Antitrust', text: 'No pricing, market or customer discussions.', to: '/docs/membership-agreement/project-charter#pc-13'},
  {icon: '🗓️', title: 'Attend', text: 'Voting needs 50% attendance of the last four meetings.', to: '/docs/governance/decision-making'},
]} />

**Help:** [operations@margo.org](mailto:operations@margo.org) (general, GitHub access and training) · [membership@margo.org](mailto:membership@margo.org) (membership, contacts, invoices)
