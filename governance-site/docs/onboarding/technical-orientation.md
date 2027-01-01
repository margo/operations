---
sidebar_position: 4
sidebar_label: 'Technical orientation'
title: Technical orientation
description: 'What Margo delivers, how releases work, where the work lives and how to contribute.'
---

<QuickGuide
  who="Engineers and technical leads"
  when="After registering and EasyCLA authorisation"
  goal="Know what Margo delivers, where the work lives and how to contribute"
/>

Margo defines how edge **applications**, the **workload targets** they run on (called devices before PR4) and **workload fleet managers** from different suppliers work together, building on existing IT standards. The latest release is **Preview Release 4 (PR4)**; see [docs.margo.org](https://docs.margo.org/).

## Releases

<Flow label="Release path" steps={[
  {title: 'Preview Releases', who: 'Quarterly', text: 'PR1, PR2… Pre-Draft snapshots cut on 15 March, June, September and December'},
  {title: 'Evaluate and feed back', who: 'Suppliers', text: 'Prototypes only: APIs may change'},
  {title: 'Plugfests', who: 'Members', text: 'Test implementations against each other', to: 'https://margo.org/events/'},
  {title: 'GA1', who: 'General Availability', text: 'Stable APIs, conformance tools, conformant reference implementations'},
]} />

No GA1 date is set yet. Roadmap: [project dashboard](https://margo.github.io/project-dashboard/) · Source: [Margo FAQ](https://margo.org/about/faq/)

## Learn the language

<Cards cols={3} items={[
  {icon: '👥', title: 'Personas', text: 'End users (OT users, architects) consume; suppliers (app, device, fleet manager vendors) build.', to: 'https://docs.margo.org/personas-and-definitions/personas'},
  {icon: '📖', title: 'Technical lexicon', text: 'Definitions of Margo terms.', to: 'https://docs.margo.org/personas-and-definitions/technical-lexicon'},
  {icon: '🗺️', title: 'Envisioned system design', text: 'The target architecture.', to: 'https://docs.margo.org/overview/envisioned-system-design'},
]} />

## How to contribute {#how-to-contribute}

Fixes go to [margo/specification](https://github.com/margo/specification) as pull requests on `pre-draft`; new functions go through a Specification Update Proposal. Every pull request needs EasyCLA coverage and a DCO sign-off. [Working in GitHub](working-in-github.md)
