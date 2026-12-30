---
sidebar_position: 4
title: Technical orientation
description: 'What Margo delivers, how releases work, where the work lives and how to contribute.'
---

<QuickGuide
  who="Engineers and technical leads"
  when="After registering and EasyCLA authorisation"
  goal="Know what Margo delivers, where the work lives and how to contribute"
/>

Margo defines how edge **applications**, the **workload targets** they run on (called devices before PR4) and **workload fleet managers** from different suppliers work together, building on existing IT standards. The latest release is **Preview Release 4 (PR4)**; see [docs.margo.org](https://docs.margo.org/).

## What Margo delivers

<Cards cols={3} items={[
  {icon: '📘', title: 'Specification', text: 'Pre-Draft, published at docs.margo.org. From PR4 a core specification plus deployment specifications (Helm, Compose).', to: 'https://docs.margo.org/'},
  {icon: '🧪', title: 'Reference implementation', text: 'Code-first sandbox: application registry, fleet manager and workload targets. Trails each specification release by a few weeks.', to: 'https://github.com/margo/sandbox'},
  {icon: '✅', title: 'Compliance toolkit', text: 'Conformance tests, planned for General Availability (GA1).'},
]} />

## Releases

<Flow label="Release path" steps={[
  {title: 'Preview Releases', who: 'Quarterly', text: 'PR1, PR2… Pre-Draft snapshots cut on 15 March, June, September and December'},
  {title: 'Evaluate and feed back', who: 'Suppliers', text: 'Prototypes only: APIs may change'},
  {title: 'Plugfests', who: 'Members', text: 'Test implementations against each other', to: 'https://margo.org/events/'},
  {title: 'GA1', who: 'General Availability', text: 'Stable APIs, conformance tools, conformant reference implementations'},
]} />

No GA1 date is set yet. Roadmap: [project dashboard](https://margo.github.io/project-dashboard/) · Source: [Margo FAQ](https://margo.org/about/faq/)

## Where the work lives

| Repository or site | Purpose |
| --- | --- |
| [docs.margo.org](https://docs.margo.org/) | Published specification and technical overview |
| [margo/specification](https://github.com/margo/specification) | Specification source (`pre-draft` branch) |
| [margo/sandbox](https://github.com/margo/sandbox) | Reference implementation |
| [margo/specification-enhancements](https://github.com/margo/specification-enhancements) | Enhancement requests |
| [margo/technical-wg](https://github.com/margo/technical-wg) | TWG agendas and minutes |
| [margo/EasyCLA](https://github.com/margo/EasyCLA) | Check CLA coverage |

## Learn the language

<Cards cols={3} items={[
  {icon: '👥', title: 'Personas', text: 'End users (OT users, architects) consume; suppliers (app, device, fleet manager vendors) build.', to: 'https://docs.margo.org/personas-and-definitions/personas'},
  {icon: '📖', title: 'Technical lexicon', text: 'Definitions of Margo terms.', to: 'https://docs.margo.org/personas-and-definitions/technical-lexicon'},
  {icon: '🗺️', title: 'Envisioned system design', text: 'The target architecture.', to: 'https://docs.margo.org/overview/envisioned-system-design'},
]} />

## How to contribute

<Cards cols={3} items={[
  {icon: '✏️', title: 'Fix or bug (Category 1)', text: 'Pull request to margo/specification on pre-draft.', to: 'https://github.com/margo/specification'},
  {icon: '💡', title: 'New function (Category 2)', text: 'Specification Enhancement Request, reviewed by the TWG.', to: 'https://github.com/margo/specification-enhancements'},
  {icon: '🧪', title: 'Reference implementation', text: 'Issues or pull requests on margo/sandbox.', to: 'https://github.com/margo/sandbox'},
]} />

Every pull request needs **EasyCLA** coverage and a **DCO sign-off**; code needs automated tests. [Contribution guidelines](https://github.com/margo/specification/blob/pre-draft/CONTRIBUTING.md)
