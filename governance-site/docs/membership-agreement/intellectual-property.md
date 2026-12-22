---
title: Intellectual property
sidebar_position: 3
toc_max_heading_level: 3
description: 'Copyright, patents, source code, EasyCLA, the IP exclusion review and donating an existing project.'
---

<Summary>

You **keep ownership** of what you contribute and grant **licences**. The terms come from the [TWG Charter](working-group-charters.md) and bind your organisation **and its Affiliates** once it Joins the TWG.

</Summary>

<Facts items={[
  {value: 'OWF CLA 0.9', label: 'Specification copyright', note: 'Copyright licence; you keep ownership'},
  {value: 'OWFa 0.9', label: 'Specification patents', note: 'Royalty-free unless excluded'},
  {value: 'MIT + DCO', label: 'Source code', note: 'Sign off every commit'},
  {value: 'EasyCLA', label: 'Authorisation', note: 'CLA Manager approves contributors'},
]} />

## Who owns what {#who-owns-what}

**Contributors keep the copyright in what they contribute.** Margo's terms are licences; none assigns a Contribution, or the collective work, to the Project.

| You contribute | You keep | You grant |
| --- | --- | --- |
| Specification text | Copyright | Perpetual, worldwide, royalty-free copyright licence (OWF CLA 0.9) |
| Source code | Copyright and notices | MIT License, certified by DCO sign-off |
| An existing project | Copyright, unless separately agreed | The TWG licence (MIT for code) |

TO CONFIRM: how copyright in the compiled specification is recorded.

## Copyright {#copyright}

- **Right to contribute.** Contribute only what you own or are licensed to contribute, and disclose all known copyright owners ([PC §7](project-charter.md#pc-7)). Check contractor terms, third-party material and tool-generated content.
- **What counts.** Any material you submit (email, issue, pull request, meeting remark) that ends up in a draft. Exclude something only by marking it *not a contribution*, conspicuously and in writing ([Appendix A §5.2](working-group-charters.md#a-5)).
- **OWF CLA 0.9.** TWG participants are deemed to have executed it ([Appendix B, Option 3](working-group-charters.md#patent-option-3)). It is a copyright-only grant for the development phase, letting all participants copy and build on contributions; it contains no patent grant. [Text](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/cla-copyright-grant-0-9)
- **Other standards bodies.** If the Steering Committee approves a submission, contributors grant the copyright rights it requires ([Appendix A §4.6](working-group-charters.md#a-4)).

### EasyCLA {#easycla}

Contributions to the specification are checked by **[LFX EasyCLA](https://easycla.lfx.linuxfoundation.org)**. For members, the corporate CLA *is* the Membership Agreement; nothing more to sign.

<Flow label="EasyCLA" steps={[
  {title: 'Name a CLA Manager', who: 'Your organisation'},
  {title: 'Authorise contributors', who: 'CLA Manager', text: 'By email, GitHub account or domain'},
  {title: 'Open a pull request', who: 'Contributor'},
  {title: 'EasyCLA check', who: 'Automatic', text: 'Blocks the merge if not covered'},
]} />

Check coverage by opening a trivial pull request on [margo/EasyCLA](https://github.com/margo/EasyCLA). Individuals contributing for themselves sign the individual agreement there. Help: [operations@margo.org](mailto:operations@margo.org).

## Source code {#source-code}

TWG code is subject to the **[MIT License](https://opensource.org/licenses/MIT)**, the **[DCO 1.1](https://developercertificate.org/)** and the repository's rules ([TWG Charter §2](working-group-charters.md#twg-2)). Sign off every commit:

```bash
git commit -s -m "Add device capability schema"
# Signed-off-by: Jane Engineer <jane.engineer@example.com>
```

Source code may not be a required element of the specification: the specification must be implementable without the reference implementation.

:::note MIT and patents
MIT has no express patent licence, and the OWFa 0.9 commitment covers the specification, not code. Raise this with your counsel if relevant.
:::

## Patents {#patents}

On Joining the TWG, your organisation is bound by the **[OWFa 0.9](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/open-web-foundation-agreement-0-9)** for the **current and immediately prior version** of every TWG Approved Deliverable ([Appendix B, Option 3](working-group-charters.md#patent-option-3)). OWFa 0.9 carries copyright and patent grants so anyone can make, use and sell implementations.

- Applies **automatically** when the Steering Committee approves a deliverable.
- Covers claims owned or controlled by you **and your Affiliates**.
- **Travels with the patent:** transfer documents must bind the buyer and later buyers ([Appendix B](working-group-charters.md#patent-general)).

### IP exclusion review {#ip-exclusion-review}

Margo holds an **IP exclusion review before a specification moves from Pre-Draft to Draft Deliverable**, so exclusions are raised while the content can still change.

<Flow label="IP exclusion review" steps={[
  {title: 'Notice', who: 'TWG Chair', text: 'Pre-Draft and closing date announced'},
  {title: 'Review', who: 'Each participant', text: 'Check content with patent counsel'},
  {title: 'Exclusions', who: 'Each participant', text: 'Written notice to TWG Chair before close'},
  {title: 'Publication', who: 'Project Chair', text: 'Notices published'},
  {title: 'Decision', who: 'TWG', text: 'Pre-Draft becomes Draft'},
]} />

Your TWG representative and patent counsel should watch for the notice. TO CONFIRM: window length, notice channel, and whether a second review precedes Steering Committee approval.

### Exclusion Notices {#patent-exclusions}

The agreement's **final deadline** is before the Draft becomes an Approved Deliverable ([Appendix B, Option 3 §3](working-group-charters.md#patent-option-3)). Unlisted claims stay committed.

| Patent status | Notice must include |
| --- | --- |
| Issued or published | Patent or application numbers |
| Unpublished | The application text, or the draft sections affected (the exclusion is then limited to them) |

### If you leave

Commitments already made survive. Patent commitments continue for claims in Draft Deliverables **45 days before** your withdrawal takes effect, unless excluded ([PC §8.5](project-charter.md#pc-8)).

## Contributing an existing project {#contributing-an-existing-project}

**As a rule, copyright in a donated project stays with the donor.** It is contributed under the TWG licence (MIT for code) and existing notices are kept. A **transfer of ownership** (copyright, trademark, domain) or any other bespoke term is a **separate arrangement between the legal teams** and does not change the Membership Agreement.

Before donating, confirm:

- you own it or are licensed to contribute it, and have listed all copyright owners ([PC §7](project-charter.md#pc-7));
- dependencies are MIT-compatible;
- commits are signed off, or a single DCO-compliant import commit is made;
- third-party trademarks are removed or licensed ([PC §10](project-charter.md#pc-10));
- the TWG (and, if significant, the Steering Committee) accepts it. TO CONFIRM the approval process.

## Trademarks {#trademarks}

- Margo may use your logo to identify you as a member; other uses need your written consent ([PC §10.1](project-charter.md#pc-10)).
- Use the formal name *Joint Development Foundation Projects, LLC, Margo Series* in legal documents ([PC §10.2](project-charter.md#pc-10)).
- Margo trademarks on deliverables need Steering Committee approval ([PC §10.3](project-charter.md#pc-10)).
- Follow the [JDF trademark policy](https://jointdevelopment.org/policies/trademark-policy/) and [Margo brand guidelines](https://margo.org/resources/brand-guidelines/).

## Confidentiality {#confidentiality}

Nothing shared in Margo is confidential, whatever its markings, but non-public material may not be published without approval ([PC §11](project-charter.md#pc-11)).
