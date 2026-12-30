---
title: Intellectual property
sidebar_position: 3
toc_max_heading_level: 3
description: 'Copyright, patents, source code, the IP exclusion review, EasyCLA and donating an existing project.'
---

<Summary>

**You keep the copyright** in what you contribute. Margo takes no ownership of it: you grant **licences**, and nothing in the agreement assigns copyright. Once a specification moves into **Draft**, contributed IP that was not excluded is committed to the Project under those licences and cannot be withdrawn. The terms come from the [TWG Charter](working-group-charters.md) and bind your organisation **and its Affiliates** once it Joins the TWG.

</Summary>

## What happens to your IP {#lifecycle}

<Flow label="IP lifecycle" steps={[
  {title: 'Contribute', role: 'org', text: 'You keep copyright; licence granted (OWF CLA 0.9 / MIT)'},
  {title: 'Pre-Draft', role: 'twg', text: 'Content proposed; still open to change'},
  {title: 'IP exclusion review', role: 'org', who: 'Each participant', text: 'Last practical point to exclude patent claims', optional: true, to: '#ip-exclusion-review'},
  {title: 'Draft Deliverable', role: 'twg', text: 'Unexcluded IP committed to the Project'},
  {title: 'Approved Deliverable', role: 'sc', text: 'OWFa 0.9 patent licence applies automatically'},
  {title: 'Published', role: 'chair', who: 'Project Chair', text: 'With its licensing terms'},
]} />

## Who owns what {#who-owns-what}

<Must
  title="Your organisation keeps the copyright in what it contributes"
  summary="Margo takes no ownership of a member's contribution. Under the agreement your organisation grants licences, and nothing in the agreement assigns copyright."
  items={[
    {text: 'TWG participants grant a perpetual, worldwide, non-exclusive, royalty-free copyright licence under the OWF CLA 0.9.', ref: 'App. B Opt. 3', to: '/docs/membership-agreement/working-group-charters#patent-option-3'},
    {text: 'Contribute only what you own or have sufficient rights to contribute, and disclose all known copyright owners.', ref: 'PC §7', to: '/docs/membership-agreement/project-charter#pc-7'},
    {text: 'The option that gives the Project the collective work (Copyright Option 1) is not selected for the TWG.', ref: 'App. B', to: '/docs/membership-agreement/working-group-charters#copyright-options'},
  ]}
/>


| Material | Who owns the copyright | What is granted | Clause |
| --- | --- | --- | --- |
| **Your contribution** to a TWG specification, including comments that end up in a draft | Your organisation, or the owners you disclosed when contributing | A perpetual, worldwide, non-exclusive, royalty-free copyright licence to copy, adapt, display, perform, sublicense, distribute and implement it, to the extent of your copyright. It runs to anyone who exercises those rights, not only to Margo. | [TWG Charter §2](working-group-charters.md#twg-2) (OWF 0.9 selected) · [Appendix B, Option 3 §2](working-group-charters.md#patent-option-3) · OWF CLA 0.9 §2.1 · [PC §7](project-charter.md#pc-7) |
| **What the Project may do with it** | Unchanged: your organisation | Use it within that licence; publish an Approved Deliverable with its licensing terms; submit it to another standards body only with Steering Committee approval, for which contributors grant the copyright rights needed | [Appendix A §4.5–4.6](working-group-charters.md#a-4) |
| **Source code** | Your organisation; keep your copyright notices | [MIT License](https://opensource.org/licenses/MIT), with a [DCO 1.1](https://developercertificate.org/) sign-off on every commit | [TWG Charter §2](working-group-charters.md#twg-2) (Source Code: MIT selected) |
| **Datasets** | Not applicable | No dataset licence is selected: the TWG Charter does not list datasets as a deliverable | [TWG Charter §2](working-group-charters.md#twg-2) (Dataset: not selected) |
| **The assembled specification** (the collective work) | No clause selected for the TWG gives it to the Project. The JDF option that would, Copyright Option 1 §2 (*"all copyright created in the collective work belongs to the Project"*), is not selected for the TWG. TO CONFIRM how copyright in the compiled specification is recorded. | Each contribution in it stays licensed as above | [TWG Charter §2](working-group-charters.md#twg-2) · [Appendix B, copyright options](working-group-charters.md#copyright-options) |

**Ownership of the assembled work is not ownership of contributions.** Even in a group that selects Copyright Option 1, the Project's ownership covers the collective work as assembled; each participant still grants only a licence to its own contribution (Option 1 §1). Margo's TWG has not selected that option.

Non-members taking part under [Appendix C](appendix-c-non-member.md) also grant a licence, not ownership.

## Topic by topic {#topics}

Select a topic to open it; use the arrows to move between topics.

<InfoCards cols={3} label="Topic">

<InfoCard id="copyright-rules" icon="©️" title="Copyright rules" summary="What counts as a Contribution and what you must own">

| Copyright rule | Source |
| --- | --- |
| Contribute only what you own or are licensed to contribute, and name all known copyright owners | [PC §7](project-charter.md#pc-7) |
| A Contribution is anything you submit (email, issue, pull request, meeting remark) that ends up in a draft, unless marked *not a contribution* in writing | [Appendix A §5.2](working-group-charters.md#a-5) |
| TWG participants are deemed to have executed the OWF CLA 0.9: a copyright-only licence, no patent grant | [Appendix B, Option 3](working-group-charters.md#patent-option-3) |

</InfoCard>

<InfoCard id="contributing-an-existing-project" icon="📦" title="Contributing an existing project" summary="Ownership, licence and sign-off checks">

| Check | What to confirm | Why |
| --- | --- | --- |
| **Ownership** | You own the project, or are licensed to contribute it, and have listed every copyright owner | [PC §7](project-charter.md#pc-7) |
| **Copyright** | It stays with you; existing copyright notices are kept | TWG terms are licences ([who owns what](#who-owns-what)) |
| **Licence** | Code is contributed under MIT; dependencies are MIT-compatible | [TWG Charter §2](working-group-charters.md#twg-2) |
| **Sign-off** | Every commit is signed off, or a single DCO-compliant import commit is made | [DCO](https://developercertificate.org/) |
| **Trademarks** | Third-party names and logos are removed or licensed | [PC §10](project-charter.md#pc-10) |
| **Ownership** | Not transferred. Margo does not take assignments; a [letter of acknowledgement](#acknowledgement-letter) can record the contribution | The agreement grants licences only |
| **Acceptance** | The TWG (and, if significant, the Steering Committee) agrees to take it on | TO CONFIRM approval process |

</InfoCard>

<InfoCard id="patents" icon="🧾" title="Patents" summary="OWFa 0.9: royalty-free, with exclusions">

On Joining the TWG, your organisation is bound by the **[OWFa 0.9](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/open-web-foundation-agreement-0-9)** for the **current and immediately prior version** of every TWG Approved Deliverable ([Appendix B, Option 3](working-group-charters.md#patent-option-3)). The OWFa 0.9 carries copyright and patent grants so that anyone can make, use and sell implementations.

| Point | Detail |
| --- | --- |
| When it applies | Automatically, when the Steering Committee approves a deliverable |
| Whose patents | Claims owned or controlled by your organisation **and its Affiliates** |
| If you sell a patent | The commitment travels with it: transfer documents must bind the buyer and later buyers ([Appendix B](working-group-charters.md#patent-general)) |

| If you leave Margo | Detail |
| --- | --- |
| Draft Deliverables | Still bound for drafts that existed 45 days before you left ([PC §8.5](project-charter.md#pc-8)) |
| Approved Deliverables | The licence continues |

</InfoCard>

<InfoCard id="ip-exclusion-review" icon="🔍" title="IP exclusion review" summary="Before a specification moves into Draft">

Margo holds an **IP exclusion review before a specification moves from Pre-Draft to Draft Deliverable**. It is your organisation's opportunity to check the content against its patent portfolio and exclude claims while the text can still change.

<Flow label="IP exclusion review" steps={[
  {title: 'Notice', role: 'twg', who: 'TWG Chair', text: 'Pre-Draft and closing date announced'},
  {title: 'Review', role: 'org', who: 'Each participant', text: 'Check the content with patent counsel'},
  {title: 'Exclusions', role: 'org', who: 'Each participant', text: 'Written Exclusion Notice to the TWG Chair'},
  {title: 'Publication', role: 'chair', who: 'Project Chair', text: 'Notices published'},
  {title: 'Draft', role: 'twg', text: 'Unexcluded IP committed to the Project'},
]} />

:::warning Once a specification is in Draft
Contributed IP that was **not excluded** in the review is committed to the Project. The copyright licence is already in place; patent claims not excluded will be licensed under the OWFa 0.9 when the specification is approved; and **leaving Margo does not withdraw them** ([PC §8.5](project-charter.md#pc-8)). Ownership does not transfer: the commitment is a licence.
:::

Your TWG representative and patent counsel should watch for the notice. The agreement's formal deadline for exclusions is before the Draft becomes an Approved Deliverable. TO CONFIRM: review window length, notice channel, and whether a second review precedes Steering Committee approval.

**Exclusion Notices**

| Patent status | The notice must include |
| --- | --- |
| Issued or published | Patent or application numbers |
| Unpublished | The application text, or the draft sections affected (the exclusion is then limited to those sections) |

Claims not listed stay committed. The Project Chair publishes notices ([Appendix B, Option 3 §3](working-group-charters.md#patent-option-3)).

</InfoCard>

<InfoCard id="source-code" icon="💻" title="Source code" summary="MIT, with a DCO sign-off on every commit">

| Rule | Detail |
| --- | --- |
| Licence | [MIT License](https://opensource.org/licenses/MIT) |
| Sign-off | [Developer Certificate of Origin 1.1](https://developercertificate.org/) on every commit: `git commit -s` |
| Repository rules | Policies and governance rules in each repository apply ([TWG Charter §2](working-group-charters.md#twg-2)) |
| Specification independence | Code may not be a required element of the specification |
| Patents | MIT has no express patent licence, and the OWFa 0.9 covers the specification, not code. Raise this with your counsel if relevant. |

</InfoCard>

<InfoCard id="easycla" icon="✅" title="EasyCLA" summary="How contributors are authorised">

Contributions are checked by **[LFX EasyCLA](https://easycla.lfx.linuxfoundation.org)**. For members, the corporate CLA *is* the Membership Agreement, so there is nothing more to sign.

<Flow label="EasyCLA" steps={[
  {title: 'Name a CLA Manager', role: 'org'},
  {title: 'Authorise contributors', role: 'org', who: 'CLA Manager', text: 'By email, GitHub account or domain'},
  {title: 'Open a pull request', role: 'org', who: 'Contributor'},
  {title: 'EasyCLA check', role: 'auto', text: 'Blocks the merge if not covered'},
]} />

Check coverage with a trivial pull request on [margo/EasyCLA](https://github.com/margo/EasyCLA). Individuals contributing for themselves sign the individual agreement there. Help: [operations@margo.org](mailto:operations@margo.org).

</InfoCard>

<InfoCard id="trademarks" icon="™️" title="Trademarks and confidentiality" summary="Logos, the Margo name and what you share">

| Topic | Rule | Source |
| --- | --- | --- |
| Your logo | Margo may use it to identify you as a member; other uses need your written consent | [PC §10.1](project-charter.md#pc-10) |
| Margo's legal name | *Joint Development Foundation Projects, LLC, Margo Series* in legal documents | [PC §10.2](project-charter.md#pc-10) |
| Margo marks on deliverables | Need Steering Committee approval | [PC §10.3](project-charter.md#pc-10) |
| Using the Margo brand | [JDF trademark policy](https://jointdevelopment.org/policies/trademark-policy/) · [Margo brand guidelines](https://margo.org/resources/brand-guidelines/) | |
| Confidentiality | Nothing shared is confidential, whatever its markings; non-public material may not be published without approval | [PC §11](project-charter.md#pc-11) |

</InfoCard>

<InfoCard id="staff-rule" icon="🛑" title="For Margo and Linux Foundation staff" summary="No deeds, side letters or assignments">

:::danger Do not offer deeds, side letters or assignments
These change the agreement, which every member signs [as is](index.md#signed-as-is). Do not draft, offer or agree to a copyright assignment, a deed or a side letter about ownership. Refer any such question to Linux Foundation Legal through the Margo PM (TO CONFIRM contact).
:::

:::warning Don't say
- "Margo (or the Linux Foundation) owns your contribution."
- "You can assign your copyright to Margo."
- "Margo owns the specification", unless Legal confirms how the compiled specification is recorded.

Say instead: **"You keep the copyright; Margo receives a licence under the agreement."**
:::

</InfoCard>

<InfoCard id="acknowledgement-letter" icon="📄" title="Paperwork for audit or reporting" summary="A letter of acknowledgement">

A member that needs a record for internal audit or reporting can ask for a **letter of acknowledgement**. It records that the contribution was made and accepted. It does not change ownership or the agreement. Margo and Linux Foundation Legal agree the wording. TO CONFIRM that these letters are offered. Ask at [membership@margo.org](mailto:membership@margo.org).

</InfoCard>

</InfoCards>

**Source texts:** [OWF CLA 0.9](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/cla-copyright-grant-0-9) · [OWFa 0.9](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/open-web-foundation-agreement-0-9) · [MIT License](https://opensource.org/licenses/MIT) · [DCO 1.1](https://developercertificate.org/) · [the agreement (PDF)](pathname:///files/Margo-Membership-Agreement-JDF-5.0.1-Margo-1.0-2024-03-19.pdf)
