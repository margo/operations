---
sidebar_position: 3
title: Technical Working Group
description: 'Scope, IP terms and participation rules of the Technical Working Group.'
---

<Summary>

The Technical Working Group (TWG) is Margo's only active Working Group. It builds the specification, reference implementation and compliance tooling under its [charter](../membership-agreement/working-group-charters.md), in Traditional Mode ([Appendix A](../membership-agreement/working-group-charters.md#appendix-a)).

</Summary>

## What it delivers

<Cards cols={4} items={[
  {icon: '📘', title: 'Specification', text: 'Open interoperability standards for the industrial edge.'},
  {icon: '🧪', title: 'Reference implementation', text: 'Open-source code-first sandbox.'},
  {icon: '✅', title: 'Compliance framework', text: 'Process and tooling for conformance.'},
  {icon: '🎓', title: 'Education', text: 'Training for adopters.'},
]} />

## IP terms

<Facts items={[
  {value: 'OWF CLA 0.9', label: 'Copyright', note: 'You keep ownership'},
  {value: 'OWFa 0.9', label: 'Patents', note: 'Royalty-free, with exclusions'},
  {value: 'MIT + DCO', label: 'Source code', note: 'Sign off every commit'},
]} />

[Intellectual property in detail](../membership-agreement/intellectual-property.md)

## Who can take part

| Level | Participation |
| --- | --- |
| Steering, General | Full, with votes ([PC §2](../membership-agreement/project-charter.md#pc-2)) |
| Contributor | If designated by the Steering Committee; no Supermajority vote |
| Non-member | With TWG approval and a signed [Non-Member Agreement](../membership-agreement/appendix-c-non-member.md) |

:::warning Joining is a legal act
Your organisation is bound by the TWG Charter as soon as it **contributes** or **joins the member list** ([PC §18.6](../membership-agreement/project-charter.md#pc-18)).
:::

## How a specification is approved

<Flow label="Specification approval" steps={[
  {title: 'Pre-Draft', role: 'twg', who: 'TWG Chair'},
  {title: 'IP exclusion review', role: 'org', who: 'Each participant', optional: true, to: '/docs/membership-agreement/intellectual-property#ip-exclusion-review'},
  {title: 'Draft Deliverable', role: 'twg'},
  {title: 'WG Approved', role: 'twg'},
  {title: 'Approved Deliverable', role: 'sc'},
]} />

Detail: [Decision making](decision-making.md) · Repositories and how to contribute: [Technical orientation](../onboarding/technical-orientation.md)
