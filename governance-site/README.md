# Margo Governance and Membership site

> **Status: DRAFT, 22 December 2026.** Awaiting Steering Committee review. Items marked **TO CONFIRM** are not yet agreed; they are listed in `docs/reference/open-questions.md`.

The source for **https://operations.margo.org/margo-overview/governance/**, the page linked as *Governance* from margo.org. It explains how Margo is governed, walks through the Margo Membership Agreement section by section, and covers joining and onboarding.

Built with [Docusaurus 3](https://docusaurus.io/). The structure and look follow the Appia Foundation [Membership Support](https://appia-foundation.github.io/Membership-Support/) guide, branded for Margo.

## Layout

| Path | Contents |
| --- | --- |
| `src/pages/index.js` | Cover page: hero, "where are you?" cards, section cards and the joining flow |
| `src/components/JoiningFlow/steps.js` | The nine joining steps and their owners. Edit text here. |
| `src/components/OrgChart/index.js` | The organisational chart. Edit the arrays at the top. |
| `docs/getting-started.md` | Start here: ground rules and how to read the guide |
| `docs/governance/` | Overview, Steering Committee, Working Groups, Focus Groups and Sounding Board, decision making |
| `docs/membership-agreement/` | Overview (signed as is), what you sign, intellectual property, and one page per part of the agreement |
| `docs/onboarding/` | How joining works, levels and fees, after you join |
| `docs/reference/` | FAQ, glossary, open questions |
| `static/files/` | Non-executable reference copy of the Membership Agreement (PDF) |
| `src/css/custom.css` | All brand colours and page styling |

## Writing clause cards

Agreement pages use a collapsible card per clause:

```md
## §7 Conditions for Contributions {#pc-7}

<details>
<summary><span class="clause-ref">PC §7</span>You must have the right to contribute</summary>

<span class="label">In plain terms</span>

What the clause says.

<span class="label">What it means for you</span>

The practical consequence and any action.

</details>
```

Keep the `{#pc-7}` style anchors stable: other pages link to them, and the build fails on broken links or anchors.

## Working locally

```bash
cd governance-site
npm ci
npm start        # preview at http://localhost:3000/margo-overview/governance/
npm run build    # static output in build/
```

## Publishing

`.github/workflows/governance-site.yml` runs on every push to `main` that touches `governance-site/`. It builds the site and copies it into the `gh-pages` branch at `margo-overview/governance/`, keeping all other files, so the rest of operations.margo.org is unchanged.

## Conventions

- British English; dates as 22 December 2026.
- Professional, plain language for technical, legal and programme readers.
- Every summary of the agreement links to the clause it explains. The agreement prevails over this guide.
- Roles, not personal contact details, except the named leadership on the Steering Committee page.
- The draft banner on every page is in `src/theme/DocItem/Content/index.js`. Remove it once the Steering Committee approves the guide.
