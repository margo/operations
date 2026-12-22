---
sidebar_position: 4
title: Technical orientation
description: 'What Margo delivers, how releases work, where the work lives and how to contribute.'
---

## What Margo delivers

Margo defines how edge **applications**, **edge devices** and **workload fleet managers** from different suppliers work together. The TWG produces three things:

| Deliverable | Status |
| --- | --- |
| **Specification**: interaction patterns built on existing IT standards | Pre-Draft, published at [docs.margo.org](https://docs.margo.org/) |
| **Reference implementation**: the code-first [sandbox](https://github.com/margo/sandbox) (application repository, workload fleet manager, edge devices) | Open source; usually a few weeks behind the specification |
| **Compliance toolkit**: conformance tests | Planned for General Availability (GA1) |

Source: [Margo FAQ](https://margo.org/about/faq/).

## Releases

- **Preview Releases** (PR1, PR2, …) are Pre-Draft snapshots taken each quarter (mid-March, June, September, December). They are for evaluation and prototypes: APIs may change.
- **General Availability (GA1)** adds stable APIs, conformance tools and fully conformant reference implementations. Only then can products be built to claim compliance.
- Main workflows today: enrolling devices and application repositories with a fleet manager, deploying and removing applications, and viewing telemetry (OpenTelemetry) and infrastructure metrics.

Roadmap: [margo.github.io/project-dashboard](https://margo.github.io/project-dashboard/)

## Where the work lives

| Repository or site | Purpose |
| --- | --- |
| [docs.margo.org](https://docs.margo.org/) | Published specification and technical overview |
| [margo/specification](https://github.com/margo/specification) | Specification source; work happens on the `pre-draft` branch |
| [margo/sandbox](https://github.com/margo/sandbox) | Code-first reference implementation; bugs and feature requests |
| [margo/specification-enhancements](https://github.com/margo/specification-enhancements) | Specification Enhancement Requests |
| [margo/technical-wg](https://github.com/margo/technical-wg) | TWG agendas and minutes |
| [margo/EasyCLA](https://github.com/margo/EasyCLA) | Check or start CLA coverage |

## Learn the language

- **Personas:** *end users* (OT users and architects) consume Margo-compliant products; *suppliers* (application, device and fleet manager vendors) build them. [Personas](https://docs.margo.org/personas-and-definitions/personas)
- **Lexicon:** [technical lexicon](https://docs.margo.org/personas-and-definitions/technical-lexicon)
- **Architecture:** [envisioned system design](https://docs.margo.org/overview/envisioned-system-design)

## How to contribute

| Type | Route |
| --- | --- |
| Editorial fix or bug (*Category 1*) | Pull request to [margo/specification](https://github.com/margo/specification) on `pre-draft` |
| New function (*Category 2*) | [Specification Enhancement Request](https://github.com/margo/specification-enhancements), reviewed by the TWG |
| Reference implementation | Issues or pull requests on [margo/sandbox](https://github.com/margo/sandbox) |

Every pull request needs EasyCLA coverage and a DCO sign-off; code changes need automated tests; keep commits small and based on `pre-draft`. [Contribution guidelines](https://github.com/margo/specification/blob/pre-draft/CONTRIBUTING.md)

## Plugfests

Regular interoperability testing events where members test implementations against each other. Dates: [margo.org/events](https://margo.org/events/).
