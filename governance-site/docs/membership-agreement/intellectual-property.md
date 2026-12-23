---
title: Intellectual property
sidebar_position: 3
toc_max_heading_level: 3
description: 'Copyright, patents, source code, the IP exclusion review, EasyCLA and donating an existing project.'
---

<Summary>

**You keep ownership** of what you contribute and give Margo **licences** to use it. Once a specification moves into **Draft**, contributed IP that was not excluded is committed to the Project under those licences and cannot be withdrawn. The terms come from the [TWG Charter](working-group-charters.md) and bind your organisation **and its Affiliates** once it Joins the TWG.

</Summary>

<Facts items={[
  {value: 'OWF CLA 0.9', label: 'Specification copyright', note: 'Licence; you keep ownership'},
  {value: 'OWFa 0.9', label: 'Specification patents', note: 'Royalty-free unless excluded'},
  {value: 'MIT + DCO', label: 'Source code', note: 'Sign off every commit'},
  {value: 'EasyCLA', label: 'Authorisation', note: 'CLA Manager approves contributors'},
]} />

## What happens to your IP, stage by stage {#lifecycle}

<Flow label="IP lifecycle" steps={[
  {title: 'Contribute', role: 'org', text: 'You keep copyright; licence granted (OWF CLA 0.9 / MIT)'},
  {title: 'Pre-Draft', role: 'twg', text: 'Content proposed; still open to change'},
  {title: 'IP exclusion review', role: 'org', who: 'Each participant', text: 'Last practical point to exclude patent claims', optional: true, to: '#ip-exclusion-review'},
  {title: 'Draft Deliverable', role: 'twg', text: 'Unexcluded IP committed to the Project'},
  {title: 'Approved Deliverable', role: 'sc', text: 'OWFa 0.9 patent licence applies automatically'},
  {title: 'Published', role: 'chair', who: 'Project Chair', text: 'With its licensing terms'},
]} />

| Stage | Copyright | Patents | Can you still exclude? | If you leave Margo |
| --- | --- | --- | --- | --- |
| **Contribution** | You own it; Margo has a perpetual licence | Not yet committed | Yes | Licence already given stays |
| **Pre-Draft** | As above | Not yet committed | Yes, in the IP exclusion review | As above |
| **Draft Deliverable** | As above | **Committed** unless excluded | Formally yes, until approval; in practice the review is the moment | Bound for drafts that existed 45 days before you left ([PC §8.5](project-charter.md#pc-8)) |
| **Approved Deliverable** | As above | **Licensed** under OWFa 0.9 (current and prior version) | No | Licence continues |

## Copyright and ownership {#who-owns-what}

:::tip The rule
**Copyright stays with the contributing organisation.** Whether you contribute a line of specification text, code or an entire project, your organisation remains the copyright owner. Margo receives a licence, not ownership. None of the Technical Working Group's terms assigns copyright to the Project.
:::

| You contribute | You keep | Margo receives |
| --- | --- | --- |
| Specification text | Copyright | Perpetual, worldwide, royalty-free copyright licence ([OWF CLA 0.9](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/cla-copyright-grant-0-9)) |
| Source code | Copyright and copyright notices | [MIT License](https://opensource.org/licenses/MIT), certified by a [DCO](https://developercertificate.org/) sign-off |
| An existing project | Copyright and notices | The TWG licence (MIT for code) |

**Transferring copyright is never automatic.** If an organisation wants to transfer ownership of copyright (or a trademark or domain) to Margo, that is a **separate legal agreement between the contributing organisation's legal entity and the Linux Foundation / Joint Development Foundation legal entity**. It is negotiated by those legal teams and does not change the Membership Agreement.

| Copyright rule | Source |
| --- | --- |
| Contribute only what you own or are licensed to contribute, and name all known copyright owners | [PC §7](project-charter.md#pc-7) |
| A Contribution is anything you submit (email, issue, pull request, meeting remark) that ends up in a draft, unless marked *not a contribution* in writing | [Appendix A §5.2](working-group-charters.md#a-5) |
| TWG participants are deemed to have executed the OWF CLA 0.9: a copyright-only licence, no patent grant | [Appendix B, Option 3](working-group-charters.md#patent-option-3) |
| If the Steering Committee approves a submission to another standards body, contributors grant the copyright rights it needs | [Appendix A §4.6](working-group-charters.md#a-4) |

TO CONFIRM: how copyright in the compiled specification is recorded.

## Contributing an existing project {#contributing-an-existing-project}

| Check | What to confirm | Why |
| --- | --- | --- |
| **Ownership** | You own the project, or are licensed to contribute it, and have listed every copyright owner | [PC §7](project-charter.md#pc-7) |
| **Copyright** | It stays with you; existing copyright notices are kept | TWG terms are licences |
| **Licence** | Code is contributed under MIT; dependencies are MIT-compatible | [TWG Charter §2](working-group-charters.md#twg-2) |
| **Sign-off** | Every commit is signed off, or a single DCO-compliant import commit is made | [DCO](https://developercertificate.org/) |
| **Trademarks** | Third-party names and logos are removed or licensed | [PC §10](project-charter.md#pc-10) |
| **Transfer of ownership** | Only by separate agreement between the legal entities. Raise it early. | Not part of the Membership Agreement |
| **Acceptance** | The TWG (and, if significant, the Steering Committee) agrees to take it on | TO CONFIRM approval process |

## Patents {#patents}

On Joining the TWG, your organisation is bound by the **[OWFa 0.9](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/open-web-foundation-agreement-0-9)** for the **current and immediately prior version** of every TWG Approved Deliverable ([Appendix B, Option 3](working-group-charters.md#patent-option-3)). The OWFa 0.9 carries copyright and patent grants so that anyone can make, use and sell implementations.

| Point | Detail |
| --- | --- |
| When it applies | Automatically, when the Steering Committee approves a deliverable |
| Whose patents | Claims owned or controlled by your organisation **and its Affiliates** |
| If you sell a patent | The commitment travels with it: transfer documents must bind the buyer and later buyers ([Appendix B](working-group-charters.md#patent-general)) |

### IP exclusion review {#ip-exclusion-review}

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

### Exclusion Notices {#patent-exclusions}

| Patent status | The notice must include |
| --- | --- |
| Issued or published | Patent or application numbers |
| Unpublished | The application text, or the draft sections affected (the exclusion is then limited to those sections) |

Claims not listed stay committed. The Project Chair publishes notices ([Appendix B, Option 3 §3](working-group-charters.md#patent-option-3)).

## Source code {#source-code}

| Rule | Detail |
| --- | --- |
| Licence | [MIT License](https://opensource.org/licenses/MIT) |
| Sign-off | [Developer Certificate of Origin 1.1](https://developercertificate.org/) on every commit: `git commit -s` |
| Repository rules | Policies and governance rules in each repository apply ([TWG Charter §2](working-group-charters.md#twg-2)) |
| Specification independence | Code may not be a required element of the specification |
| Patents | MIT has no express patent licence, and the OWFa 0.9 covers the specification, not code. Raise this with your counsel if relevant. |

### EasyCLA {#easycla}

Contributions are checked by **[LFX EasyCLA](https://easycla.lfx.linuxfoundation.org)**. For members, the corporate CLA *is* the Membership Agreement, so there is nothing more to sign.

<Flow label="EasyCLA" steps={[
  {title: 'Name a CLA Manager', role: 'org'},
  {title: 'Authorise contributors', role: 'org', who: 'CLA Manager', text: 'By email, GitHub account or domain'},
  {title: 'Open a pull request', role: 'org', who: 'Contributor'},
  {title: 'EasyCLA check', role: 'auto', text: 'Blocks the merge if not covered'},
]} />

Check coverage with a trivial pull request on [margo/EasyCLA](https://github.com/margo/EasyCLA). Individuals contributing for themselves sign the individual agreement there. Help: [operations@margo.org](mailto:operations@margo.org).

## Trademarks and confidentiality {#trademarks}

| Topic | Rule | Source |
| --- | --- | --- |
| Your logo | Margo may use it to identify you as a member; other uses need your written consent | [PC §10.1](project-charter.md#pc-10) |
| Margo's legal name | *Joint Development Foundation Projects, LLC, Margo Series* in legal documents | [PC §10.2](project-charter.md#pc-10) |
| Margo marks on deliverables | Need Steering Committee approval | [PC §10.3](project-charter.md#pc-10) |
| Using the Margo brand | [JDF trademark policy](https://jointdevelopment.org/policies/trademark-policy/) · [Margo brand guidelines](https://margo.org/resources/brand-guidelines/) | |
| Confidentiality | Nothing shared is confidential, whatever its markings; non-public material may not be published without approval | [PC §11](project-charter.md#pc-11) |

## Read the source texts {#source-texts}

| Text | Applies to |
| --- | --- |
| [OWF CLA 0.9: Contribution Copyright Grant](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/cla-copyright-grant-0-9) | Copyright in TWG specification contributions |
| [Open Web Foundation Agreement 0.9 (OWFa 0.9)](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/open-web-foundation-agreement-0-9) | Patents and copyright in Approved Deliverables |
| [OWF 0.9 agreements overview](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims) | How the CLA 0.9 and OWFa 0.9 fit together |
| [MIT License](https://opensource.org/licenses/MIT) | TWG source code |
| [Developer Certificate of Origin 1.1](https://developercertificate.org/) | Every code commit |
| [Non-executable Membership Agreement (PDF)](pathname:///files/Margo-Membership-Agreement-JDF-5.0.1-Margo-1.0-2024-03-19.pdf) | The authoritative text |
