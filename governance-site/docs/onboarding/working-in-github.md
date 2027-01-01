---
title: 'Working in GitHub'
sidebar_label: 'Working in GitHub'
sidebar_position: 5
description: 'How Margo uses GitHub: from an issue or pull request to a Preview Release, proposing new functionality, and getting set up.'
---

<QuickGuide
  who="Engineers and anyone proposing a change to the specification or sandbox"
  when="Once you are registered and authorised in EasyCLA"
  goal="Raise, review and land changes the Margo way"
  next={{label: 'Governance: the agreement at a glance', to: '/docs/governance/agreement-at-a-glance'}}
/>

GitHub is where Margo's work happens: every change, review and decision on the specification and sandbox is recorded there. Select a step or a task to see how to do it; use the arrows to move on. The Margo [contribution guidelines](https://github.com/margo/specification/blob/pre-draft/CONTRIBUTING.md) are the authoritative source.

## Fix or improve the specification {#change-flow}

Category 1: bugs, editorial changes and small fixes.

<InfoCards cols={6} label="Step">

<InfoCard id="raise-an-issue" num="1" hue={8} title="Raise an issue" summary="Using the right issue form." tags="issue bug enhancement problem statement form">

1. Open [margo/specification](https://github.com/margo/specification) and click the **Issues** tab.
2. Click **New issue** and choose a form:

| Form | Use it for |
| --- | --- |
| **Bug report** | Something wrong in the specification |
| **Enhancement request** | A change or addition to the specification |
| **Problem statement** | A problem that needs a resolution, before proposing one |
| **Business feature** / **Technical feature** | Roadmap work items (TWG use) |

3. Fill in the required fields and click **Create**. Refer to the issue by its number, for example **#123**.

For new features, raise an issue first and wait for the maintainers' feedback before you start work.

</InfoCard>

<InfoCard id="open-a-pull-request" num="2" hue={30} title="Open a pull request" summary="Based on the latest pre-draft branch." tags="pull request pr branch fork pre-draft template">

1. Fork the repository, or create a branch if you have write access.
2. Base your work on the latest **`pre-draft`** branch.
3. Keep commits small and logical: one fix or change per commit; the build must work after each commit.
4. Sign off every commit (see [Sign your commits](#sign-your-commits)).
5. Open the pull request against **`pre-draft`** and complete the template: description, the issues it addresses, the change type (*Fix*, *New enhancement* or *Content edits*) and the checklist.

</InfoCard>

<InfoCard id="pass-the-checks" num="3" hue={50} title="Pass the checks" summary="EasyCLA, DCO sign-off and CI." tags="easycla cla dco ci checks bot">

Every pull request runs automatic checks:

- **EasyCLA:** confirms your contribution is covered by your organisation's Corporate CLA (or an Individual CLA). If not, the EasyCLA bot tells you what to do; your CLA Manager can authorise you. [EasyCLA](/docs/membership-agreement/intellectual-property#easycla)
- **DCO:** every commit carries a `Signed-off-by` line.
- **CI pipeline:** the specification builds; code changes include automated tests.

All checks must pass before a pull request can be merged.

</InfoCard>

<InfoCard id="review" num="4" hue={80} title="Review" summary="By the specification maintainers and the TWG." tags="review maintainers codeowners comment suggest approve">

Pull requests are reviewed by the specification maintainers (`@margo/maintainers-spec`) and TWG members.

1. Open the **Pull requests** tab, then the pull request, then **Files changed**.
2. Comment on a line with the blue **+**; use the **suggestion** button to propose exact wording.
3. Click **Review changes** and choose **Comment**, **Approve** or **Request changes**.

Reply to every comment; resolve a conversation only when the reviewer is content.

</InfoCard>

<InfoCard id="merged" num="5" hue={110} title="Merged into pre-draft" summary="Accepted changes join the working specification." tags="merge pre-draft accepted">

Accepted pull requests are merged into the **`pre-draft`** branch, where the next release is prepared.

</InfoCard>

<InfoCard id="released" num="6" hue={140} title="Released" summary="In the next quarterly Preview Release." tags="release preview pr docs.margo.org">

Changes on `pre-draft` appear in the next **Preview Release**, published at [docs.margo.org](https://docs.margo.org/). Preview Releases are cut quarterly. [Releases](/docs/onboarding/technical-orientation#releases)

</InfoCard>

</InfoCards>

## Propose new functionality {#sup}

Category 2: new functions go through a **Specification Update Proposal (SUP)** in [margo/specification-enhancements](https://github.com/margo/specification-enhancements).

<InfoCards cols={5} label="Stage">

<InfoCard id="enhancement-request" num="1" hue={8} title="Enhancement request" summary="Describe the proposed function." tags="enhancement request sup template category 2">

Submit a **Specification Enhancement Request** using the [SUP template](https://github.com/margo/specification-enhancements/blob/main/sup-template.md). Accepted requests are added to the roadmap.

</InfoCard>

<InfoCard id="sup-design" num="2" hue={40} title="Technical design (P1)" summary="A draft pull request in /proposals." tags="sup draft proposals design p1">

A **draft** pull request in the `/proposals` folder shows the SUP has started. The SUP group works on the technical design and supporting code; community members can already comment.

</InfoCard>

<InfoCard id="sup-review" num="3" hue={70} title="Final review (P2)" summary="Two weeks for feedback." tags="sup review feedback p2 two weeks">

The pull request leaves draft: the design and example code are ready for final review. Margo community members have **two weeks** to give feedback or prepare alternative proposals.

</InfoCard>

<InfoCard id="sup-vote" num="4" hue={105} title="Vote" summary="By the TWG technical leads." tags="vote twg leads sup">

Once all comments are addressed, the TWG technical leads vote on the SUP.

</InfoCard>

<InfoCard id="sup-approved" num="5" hue={140} title="Approved (P3)" summary="The specification and sandbox are updated." tags="approved p3 sup sandbox specification">

The SUP group updates the specification and the code-first sandbox. Approved proposals move to `completed`; rejected ones to `rejected`.

</InfoCard>

</InfoCards>

Before a specification moves into Draft, members are asked to identify IP to exclude. [IP exclusion review](/docs/membership-agreement/intellectual-property#ip-exclusion-review)

## Getting started {#getting-started}

<InfoCards cols={3} label="Task">

<InfoCard id="set-up-your-account" icon="🚀" title="Set up your account" summary="Account, access, EasyCLA and notifications." tags="account signup access notifications watch">

1. **Create a GitHub account**, or use your existing one, with your work email added.
2. **Register** with the Margo registration form so you are invited to the Margo GitHub organisation; accept the email invitation. [After you join](/docs/onboarding/after-joining#1-registers)
3. **Get authorised in EasyCLA** by your organisation's CLA Manager. To check before your first pull request, open a pull request on [margo/EasyCLA](https://github.com/margo/EasyCLA).
4. **Set notifications:** on each repository click **Watch** and choose **Participating and @mentions**.

</InfoCard>

<InfoCard id="sign-your-commits" icon="✍️" title="Sign your commits" summary="A DCO sign-off on every commit." tags="dco sign off signed-off-by git commit -s">

Add a sign-off line to every commit:

```
Signed-off-by: Jane Developer <jane@example.com>
```

`git commit -s` adds it for you. The sign-off certifies the [Developer Certificate of Origin 1.1](https://developercertificate.org/): that you have the right to submit the work. Check with your employer if unsure. New files carry the required copyright header.

</InfoCard>

<InfoCard id="terminology" icon="📖" title="GitHub terms explained" summary="Repository, issue, branch, pull request, merge." tags="glossary terms repository branch commit merge">

| Term | Meaning |
| --- | --- |
| **Repository** | A project: files, issues and full change history |
| **Issue** | A numbered page for one topic: a bug, a request, a question |
| **Branch** | A line of work; `pre-draft` holds the working specification |
| **Fork** | Your own copy of a repository, for proposing changes without write access |
| **Commit** | A saved change with a message saying what and why |
| **Pull request** | A proposal to merge changes, reviewed line by line |
| **Merge** | Accepting a pull request into the target branch |
| **@mention** | `@username` in a comment notifies that person |

</InfoCard>

</InfoCards>

## Reference {#reference}

<InfoCards cols={3} label="Reference">

<InfoCard id="repositories" icon="🗂️" title="Which repository?" summary="Where each part of the work lives." tags="repository repo specification sandbox technical-wg easycla">

| Repository or site | Holds |
| --- | --- |
| [docs.margo.org](https://docs.margo.org/) | The published specification |
| [margo/specification](https://github.com/margo/specification) | Specification source (`pre-draft` branch), issues and pull requests |
| [margo/specification-enhancements](https://github.com/margo/specification-enhancements) | Enhancement requests and SUPs |
| [margo/sandbox](https://github.com/margo/sandbox) | Code-first reference implementation |
| [margo/technical-wg](https://github.com/margo/technical-wg) | TWG agendas and minutes |
| [margo/EasyCLA](https://github.com/margo/EasyCLA) | Check your CLA coverage |
| [discourse.margo.org](https://discourse.margo.org/) | Technical questions and feedback |

</InfoCard>

<InfoCard id="formatting-text" icon="🔤" title="Format text (Markdown)" summary="Headings, bold, lists, links, references." tags="markdown format text">

| You type | You get |
| --- | --- |
| `# Heading` | A heading |
| `**bold**` | **bold** |
| `- item` | A bulleted list |
| `[text](https://example.com)` | A link |
| `#123` | A link to issue 123 |
| `@username` | A notification |

</InfoCard>

<InfoCard id="learn-more" icon="🎓" title="Learn more" summary="GitHub's tutorials and free courses." tags="learn tutorial course skills">

| Resource | Covers |
| --- | --- |
| [Hello World](https://docs.github.com/en/get-started/using-github/hello-world) | Repository, branch, commit, pull request, merge in 15 minutes |
| [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) | How branches and pull requests fit together |
| [Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews) | Commenting, suggesting and approving |
| [GitHub Skills](https://skills.github.com/) | Free interactive courses |

Questions? Ask on [Discourse](https://discourse.margo.org/) or email [operations@margo.org](mailto:operations@margo.org).

</InfoCard>

</InfoCards>
