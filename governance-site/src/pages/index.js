import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import JoiningFlow from '@site/src/components/JoiningFlow';
import JoinLinks from '@site/src/components/JoinLinks';
import Leaders from '@site/src/components/Leaders';
import {LINKS} from '@site/src/components/JoiningFlow/steps';

import styles from './index.module.css';

const ABOUT = [
  {label: 'What it is', text: 'One place that explains how Margo is governed and what a member organisation signs, in plain language, with clause references.'},
  {label: 'Who it is for', text: 'Prospective and current members: technical leads, legal and IP reviewers, programme managers and authorised signatories.'},
  {label: 'How to use it', text: 'Start from the situation you are in, or open a section. Every summary links to the clause it explains.'},
  {label: 'What governs', text: 'The Margo Membership Agreement (JDF 5.0.1, Margo 1.0, 19 March 2024). This guide explains it and does not replace it.'},
];

const SECTIONS = [
  {kicker: 'Governance', title: 'How Margo is organised', description: 'Steering Committee, Working Groups, the Technical Working Group, and how they fit together.', to: '/docs/governance/overview'},
  {kicker: 'Governance', title: 'Decision making', description: 'Consensus first, Supermajority when needed, notice periods, appeals and the path from draft to Approved Deliverable.', to: '/docs/governance/decision-making'},
  {kicker: 'Membership Agreement', title: 'Understanding the agreement', description: 'What the package contains and how its documents relate. Signed as is, by every member.', to: '/docs/membership-agreement'},
  {kicker: 'Membership Agreement', title: 'What you sign', description: 'Which pages your organisation signs, what is accepted by joining a Working Group, and a signature checklist.', to: '/docs/membership-agreement/what-you-sign'},
  {kicker: 'Membership Agreement', title: 'Intellectual property', description: 'Copyright, patents and source code licensing for each Working Group, and who owns what.', to: '/docs/membership-agreement/intellectual-property'},
  {kicker: 'Membership Agreement', title: 'Section by section', description: 'Every clause of the Membership Agreement, Project Charter, Working Group Charters and appendices, explained.', to: '/docs/membership-agreement/membership-agreement-form'},
  {kicker: 'Joining', title: 'Levels and fees', description: 'Steering, General and Contributor: what each level can do and what it costs.', to: '/docs/onboarding/membership-levels'},
  {kicker: 'Joining', title: 'After you join', description: 'Registration, GitHub, LFX, mailing lists and Discourse for every participant.', to: '/docs/onboarding/after-joining'},
];

const SITUATIONS = [
  {icon: '⚖️', accent: 'blue', title: 'Our legal team is reviewing the agreement', cta: 'Section-by-section guide', to: '/docs/membership-agreement'},
  {icon: '✍️', accent: 'cyan', title: 'We are ready to sign', cta: 'Pages to sign and the checklist', to: '/docs/membership-agreement/what-you-sign'},
  {icon: '©️', accent: 'amber', title: 'We plan to contribute code, specifications or an existing project', cta: 'Copyright, patents and licences', to: '/docs/membership-agreement/intellectual-property'},
  {icon: '📝', accent: 'navy', title: 'We are ready to apply', cta: 'How joining works', to: '/docs/onboarding/joining'},
  {icon: '🚀', accent: 'blue', title: 'We have just joined', cta: 'Get your people set up', to: '/docs/onboarding/after-joining'},
  {icon: '🔁', accent: 'cyan', title: 'We want to change level or leave', cta: 'Term, renewal and withdrawal', to: '/docs/membership-agreement/project-charter#pc-8'},
];

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroGlow} aria-hidden="true" />
      <div className="container">
        <p className={styles.eyebrow}>Margo · Joint Development Foundation Projects, LLC, Margo Series</p>
        <Heading as="h1" className={styles.title}>
          Governance and Membership
        </Heading>
        <p className={styles.subtitle}>
          How Margo is governed, what your organisation agrees to when it joins, and how your
          people get started. Written for technical, legal and programme teams.
        </p>
        <div className={styles.buttons}>
          <Link className={clsx('button button--lg', styles.primaryBtn)} to="/docs/membership-agreement">
            Understand the agreement
          </Link>
          <Link className={clsx('button button--lg', styles.ghostBtn)} to={LINKS.startJourney}>
            Start your journey now
          </Link>
          <a className={styles.textButton} href="#how-joining-works">
            See the joining steps ↓
          </a>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section className={styles.about}>
      <div className="container">
        <div className={styles.aboutGrid}>
          {ABOUT.map((item) => (
            <div key={item.label} className={styles.aboutItem}>
              <span className={styles.aboutLabel}>{item.label}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SignedAsIs() {
  return (
    <section className={styles.ruleWrap}>
      <div className="container">
        <div className={styles.rule}>
          <div className={styles.ruleIcon} aria-hidden="true">§</div>
          <div>
            <p className={styles.ruleTitle}>One agreement, signed as is, by every member</p>
            <p className={styles.ruleText}>
              The Margo Membership Agreement is the same for every organisation. It is executed without
              amendment: redlines, riders, side letters and supplementary agreements are not accepted.
              Questions are always welcome.
            </p>
          </div>
          <Link className={styles.ruleLink} to="/docs/membership-agreement#signed-as-is">
            Why →
          </Link>
        </div>
      </div>
    </section>
  );
}

function Ready() {
  return (
    <section className={styles.situations}>
      <div className="container">
        <Heading as="h2">Ready to join?</Heading>
        <p className={styles.lede}>Review the agreement with your legal team, compare the levels, then apply through LFX.</p>
        <JoinLinks />
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className={styles.sections}>
      <div className="container">
        <Heading as="h2">Margo leadership</Heading>
        <p className={styles.lede}>The Chair leads the Steering Committee and countersigns Membership Agreements for the Project. The Technical Working Group Chair leads the specification and reference implementation work.</p>
        <Leaders />
      </div>
    </section>
  );
}

function Situations() {
  return (
    <section className={styles.situations}>
      <div className="container">
        <Heading as="h2">Where are you?</Heading>
        <p className={styles.lede}>Pick the situation you are in. Each page says what applies, what to do and where the detail is.</p>
        <div className={styles.situationGrid}>
          {SITUATIONS.map((item) => (
            <Link key={item.title} className={clsx(styles.situationCard, styles[item.accent])} to={item.to}>
              <span className={styles.icon} aria-hidden="true">{item.icon}</span>
              <Heading as="h3">{item.title}</Heading>
              <span className={styles.cta}>{item.cta} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sections() {
  return (
    <section className={styles.sections}>
      <div className="container">
        <Heading as="h2">Explore the guide</Heading>
        <div className={styles.sectionGrid}>
          {SECTIONS.map((item) => (
            <Link key={item.to} className={styles.sectionCard} to={item.to}>
              <span className={styles.kicker}>{item.kicker}</span>
              <Heading as="h3">{item.title}</Heading>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Governance and Membership"
      description="How Margo is governed, what members sign and how to get started: governance, the Membership Agreement explained section by section, and onboarding.">
      <Hero />
      <main>
        <About />
        <SignedAsIs />
        <Ready />
        <Situations />
        <Sections />
        <Leadership />
        <JoiningFlow />
      </main>
    </Layout>
  );
}
