---
title: Intellectual property
sidebar_position: 3
toc_max_heading_level: 3
description: 'Copyright, patents, source code licensing and trademarks under the Margo Membership Agreement, and how contributing an existing project works.'
---

The intellectual property terms are the part of the agreement that most needs your legal and IP team's attention. They are set **per Working Group**, in each Working Group Charter, from the options in [Appendix B](appendix-b-ip-options.md). They apply to your organisation, **and its Affiliates**, from the moment it Joins a Working Group.

## Summary

| | Technical Working Group | Marketing Working Group |
| --- | --- | --- |
| **Specifications: copyright** | Open Web Foundation 0.9: each participant is deemed to have executed the **OWF CLA 0.9** for its Contributions | Creative Commons Attribution 4.0 (**CC BY 4.0**) for Contributions |
| **Specifications: patents** | **OWFa 0.9**: royalty-free commitment on Approved Deliverables, with an [IP exclusion review](#ip-exclusion-review) | None selected |
| **Source code** | **MIT License**, every contribution under the **Developer Certificate of Origin 1.1** | — |
| **How contributions are authorised** | Membership Agreement, recorded in **LFX EasyCLA** ([below](#easycla)) | Membership Agreement |

## Who owns what {#who-owns-what}

**As a rule, contributors keep the copyright in what they contribute.** None of the options selected for Margo's Working Groups transfers ownership of a Contribution to the Project. Instead, each contributor gives **licences**:

| You contribute | You keep | You give |
| --- | --- | --- |
| Specification text to the TWG | Copyright ownership | A perpetual, worldwide, non-exclusive, royalty-free copyright licence under the OWF CLA 0.9 |
| Source code to the TWG | Copyright ownership (and your copyright notices) | The code under the MIT License, with a DCO sign-off certifying you have the right to submit it |
| Marketing material to the MWG | Copyright ownership | A CC BY 4.0 licence: anyone may reuse it with attribution |
| An existing project or codebase | Copyright ownership, unless your legal teams agree otherwise separately | The licence for the Working Group it goes into (MIT for code) |

:::info The Project does not take ownership of contributions
The options Margo selected are licences. None of them assigns copyright in a Contribution, or in the collective work, to the Project. TO CONFIRM how copyright in the compiled specification document is recorded (for example, in the specification's licence and copyright notice).
:::

## Copyright {#copyright}

### Your right to contribute

You may only contribute material if you are the **exclusive copyright owner**, or have **sufficient rights from the copyright owners** to contribute it under the charter terms. You must **disclose all known copyright owners** in the Contribution ([PC §7](project-charter.md#pc-7)).

In practice: check employment and contractor agreements, third-party code and text you have adapted, and material generated with tools whose terms restrict reuse.

### What counts as a Contribution

A Contribution is material you submit for inclusion that **is included** in a Draft or Approved Deliverable. "Submit" is broad: any electronic, oral or written communication made to discuss and improve the deliverable, including emails, issues, pull-request comments and meeting discussion. You can exclude a communication only by **conspicuously designating it in writing as "not a contribution"** ([Appendix A §5.2](appendix-a-governance.md#a-5)).

### Technical Working Group: OWF CLA 0.9

Under the Open Web Foundation mode, each TWG participant is **deemed to have executed the OWF Contributor License Agreement 0.9** for its Contributions ([Appendix B, Patent Option 3 §2](appendix-b-ip-options.md#patent-option-3)). The OWF CLA grants a perpetual, worldwide, non-exclusive, no-charge, royalty-free copyright licence to reproduce, prepare derivative works of, distribute and implement the Contribution. Read the [OWF CLA 0.9 text](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/cla-copyright-grant-0-9).

### How contributions are authorised: LFX EasyCLA {#easycla}

Margo records who may contribute to the specification through **[LFX EasyCLA](https://easycla.lfx.linuxfoundation.org)**. For member organisations, the corporate agreement in EasyCLA is the **Membership Agreement** itself, so there is nothing further to sign. What is needed is authorisation of the individual contributors:

1. Your organisation nominates a **CLA Manager**, usually a programme or open-source office lead.
2. The CLA Manager authorises your contributors (by name, email or GitHub account, or by email domain) in the EasyCLA corporate console.
3. When a contributor opens a pull request, the EasyCLA check confirms they are covered. A pull request that fails the check cannot be merged.

To check coverage or start the process, open a trivial pull request on [margo/EasyCLA](https://github.com/margo/EasyCLA). Individuals contributing on their own behalf, not for a member, sign the individual agreement (the [Non-Member Agreement](appendix-c-non-member.md)) through the same tool. Help: [operations@margo.org](mailto:operations@margo.org).

The specification repository states that contributions to the draft specification are made under the [OWF CLA 0.9 Contribution Copyright Grant](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/cla-copyright-grant-0-9).

### Marketing Working Group: CC BY 4.0

Contributions are licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/legalcode): anyone may share and adapt them, including commercially, provided they give attribution.

### Submissions to other standards bodies

If the Steering Committee approves submitting a deliverable to another standards organisation, the participants that developed it **agree to grant the copyright rights necessary** for that submission ([Appendix A §4.6](appendix-a-governance.md#a-4)).

## Source code {#source-code}

Source code contributed to the Technical Working Group is subject to ([TWG Charter §2](working-group-charters.md#twg-2)):

1. the **[MIT License](https://opensource.org/licenses/MIT)**;
2. the **[Developer Certificate of Origin 1.1](https://developercertificate.org/)**: every commit carries a `Signed-off-by:` line certifying that the contributor has the right to submit it under the project licence;
3. any policies and governance rules in the repository (for example `CONTRIBUTING.md`).

```bash
# Sign off every commit
git commit -s -m "Add device capability schema"
# Produces: Signed-off-by: Jane Engineer <jane.engineer@example.com>
```

Source code may **not** be a required element of an Approved Deliverable specification: the specification must be implementable without using the reference implementation.

:::note MIT and patents
The MIT License contains no express patent licence. The OWFa 0.9 patent commitment applies to Approved Deliverables (the specification), not to source code as such. Legal reviewers often ask about this; raise it with your own counsel.
:::

## Contributing an existing project {#contributing-an-existing-project}

Members sometimes want to bring an existing codebase, tool or document into Margo.

**As a rule, the copyright in a donated project stays with the donor** (and any other existing copyright holders). The project is contributed under the licence that applies to the Working Group it goes into: for code, the MIT License with DCO sign-off. Existing copyright notices are kept.

If a **transfer of ownership** is wanted, of copyright, a trademark or a domain, or the donor wants terms the Working Group Charter does not provide, that is a **separate arrangement agreed between the respective legal teams** (the donor and the Joint Development Foundation or the Linux Foundation, as appropriate). It sits alongside the Membership Agreement and does not change it.

Before donating:

| Check | Why |
| --- | --- |
| You own the copyright, or have the rights to contribute it under MIT / OWF terms | [PC §7](project-charter.md#pc-7) |
| You have listed every known copyright owner | [PC §7](project-charter.md#pc-7) |
| Third-party dependencies and their licences are compatible with MIT | Repository policy |
| Commit history can be signed off, or a single DCO-compliant import commit is made | DCO 1.1 |
| Any trademarks or product names in the code are removed or licensed | [PC §10](project-charter.md#pc-10) |
| The Working Group (and, if significant, the Steering Committee) has agreed to accept it | TO CONFIRM donation approval process |

## Patents {#patents}

### Technical Working Group: OWFa 0.9 mode

When your organisation Joins the TWG, it becomes subject to the obligations in the **[Open Web Foundation Agreement 0.9](https://www.openwebfoundation.org/the-agreements/the-owf-0-9-agreements-necessary-claims/open-web-foundation-agreement-0-9)** for the **current and one immediately prior version** of every TWG Approved Deliverable ([Appendix B, Patent Option 3](appendix-b-ip-options.md#patent-option-3)). In short, OWFa 0.9 is a royalty-free commitment covering patent claims that are necessary to implement the specification.

Key points for patent counsel:

- The commitment attaches to **Approved Deliverables**, automatically, when the Steering Committee approves them.
- It covers patents owned or controlled by your organisation **and its Affiliates**.
- It binds **successors-in-interest**. If you transfer a patent covered by the commitment, the transfer documents must bind the buyer, and require the buyer to bind later buyers ([Appendix B, For each Patent Policy Option](appendix-b-ip-options.md#patent-general)).

### IP exclusion review {#ip-exclusion-review}

Margo holds an **IP exclusion review** before a specification moves from **Pre-Draft** into **Draft Deliverable** status. It is your organisation's opportunity to check the content against its patent portfolio and file any Exclusion Notices.

| Step | What happens |
| --- | --- |
| 1. Notice | The Technical Working Group Chair announces that a Pre-Draft is proposed to become a Draft Deliverable and opens the exclusion review, stating the content and the closing date. |
| 2. Review | Each Working Group Participant checks the content with its patent counsel. |
| 3. Exclusions | Any participant that wishes to exclude claims sends a written Exclusion Notice to the Working Group Chair before the review closes. |
| 4. Publication | The Project Chair publishes Exclusion Notices received. |
| 5. Decision | The Working Group decides whether to approve the Pre-Draft as a Draft Deliverable, taking any exclusions into account. |

Who should watch for the notice: your Working Group representative and your patent counsel. If you receive no notice and file nothing, your OWFa 0.9 commitment applies to that content once it becomes an Approved Deliverable.

Under the agreement, the last point at which claims can be excluded is **before the Draft Deliverable is approved as an Approved Deliverable** ([Appendix B, Patent Option 3](appendix-b-ip-options.md#patent-option-3)). The review before Draft status is Margo's practice for raising exclusions early, while the content can still change.

TO CONFIRM: the length of the review window, how the notice is issued (mailing list, GitHub), and whether a further review is held before Steering Committee approval.

### Excluding patent claims {#patent-exclusions}

You may **exclude** specific claims, but only **before** the Draft Deliverable is approved as an Approved Deliverable, by written **Exclusion Notice** to the Working Group Chair ([Appendix B, Patent Option 3 §3](appendix-b-ip-options.md#patent-option-3)).

| Patent status | The notice must include |
| --- | --- |
| Issued patent or published application | Patent number(s), or title and application number(s) |
| Unpublished application | Either the text of the filed application, or the specific part(s) of the draft that would make the claim necessary (the exclusion is then limited to those parts) |

Any claim not listed in an Exclusion Notice stays subject to the commitment. The Project Chair publishes Exclusion Notices.

### If you leave

Withdrawal does not end commitments already made. Patent commitments continue for claims that would be covered for a Final Specification and that are **included in a Draft Deliverable 45 days before the effective date** of withdrawal or termination, unless excluded ([PC §8.5](project-charter.md#pc-8)).

## Trademarks and names {#trademarks}

| Topic | Rule | Source |
| --- | --- | --- |
| Your logo and name | The Project may use them to identify you as a member. Any other use needs your prior written permission. | [PC §10.1](project-charter.md#pc-10) |
| Margo's name in legal documents | Use the formal name *Joint Development Foundation Projects, LLC, Margo Series* | [PC §10.2](project-charter.md#pc-10) |
| Margo trademarks on deliverables | Working Group use of a Project trademark needs Steering Committee approval | [PC §10.3](project-charter.md#pc-10) |
| Using the Margo name and logo | Follow the [JDF trademark policy](https://jointdevelopment.org/policies/trademark-policy/) and [Margo brand guidelines](https://margo.org/resources/brand-guidelines/) | |

## Confidentiality {#confidentiality}

Nothing disclosed in Margo is confidential, **whatever its markings**. Do not bring confidential material into Margo. At the same time, members may not **publicly disclose** non-public Project information without Steering Committee or Working Group approval ([PC §11](project-charter.md#pc-11)).
