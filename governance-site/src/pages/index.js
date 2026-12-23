import React, {useEffect, useState} from 'react';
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
  {label: 'How to use it', text: 'Follow the three stages: before you join, joining, onboarding. Every summary links to the clause it explains.'},
  {label: 'What governs', text: 'The Margo Membership Agreement (JDF 5.0.1, Margo 1.0, 19 March 2024). This guide explains it and does not replace it.'},
  {
    label: 'Leadership',
    text: (
      <>
        Chair: <Link to="/docs/governance/overview#leadership">Bart Nieuwborg</Link>
        <br />
        TWG Chair: <Link to="/docs/governance/overview#leadership">Armand Craig</Link>
      </>
    ),
  },
];

// The three stages of the member journey, coloured red → amber → green like every process on the site.
const JOURNEY = [
  {n: 1, hue: 4, stage: 'Before you join', title: 'Understand the agreement', text: 'Levels, the agreement and IP, page by page', to: '/docs/membership-agreement'},
  {n: 2, hue: 38, stage: 'Joining', title: 'Start your journey: apply and sign', text: 'LFX application, then DocuSign', to: LINKS.startJourney},
  {n: 3, hue: 140, stage: 'Onboarding', title: 'Onboard into Margo', text: 'Registration, EasyCLA, LFX and channels', to: '/docs/onboarding/after-joining'},
];

// "Where are you?" — situations grouped by stage.
const STAGE_SITUATIONS = [
  {n: 1, hue: 4, stage: 'Before you join', items: [
    {icon: '⭐', title: 'We are comparing levels', cta: 'Levels and fees', to: '/docs/onboarding/membership-levels'},
    {icon: '⚖️', title: 'Our legal team is reviewing the agreement', cta: 'The Membership Agreement', to: '/docs/membership-agreement'},
    {icon: '©️', title: 'We plan to contribute code, specifications or an existing project', cta: 'Intellectual property', to: '/docs/membership-agreement/intellectual-property'},
  ]},
  {n: 2, hue: 38, stage: 'Joining', items: [
    {icon: '📝', title: 'We are ready to apply', cta: 'How joining and signing work', to: '/docs/onboarding/joining'},
    {icon: '✍️', title: 'We are ready to sign', cta: 'Page-by-page walkthrough', to: '/docs/membership-agreement/what-you-sign'},
    {icon: '🔎', title: 'We need a clause explained', cta: 'The agreement in detail', to: '/docs/membership-agreement/membership-agreement-form'},
  ]},
  {n: 3, hue: 140, stage: 'Onboarding', items: [
    {icon: '🚀', title: 'We have just joined', cta: 'Get your people set up', to: '/docs/onboarding/after-joining'},
    {icon: '🧑‍💻', title: 'Our engineers are getting started', cta: 'Technical orientation', to: '/docs/onboarding/technical-orientation'},
    {icon: '🔁', title: 'We want to change level or leave', cta: 'Term, renewal and withdrawal', to: '/docs/membership-agreement/project-charter#pc-8'},
  ]},
];

// "Your journey to membership": what the organisation does at each stage.
const REGISTRATION_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLScB4q9c86zeUIngV-z0HfShSNVsU5whWwcgbyUprfeJWMkp4w/viewform';
const ORG_JOURNEY = [
  {
    n: 1, hue: 8, stage: 'Before joining', title: 'Understand the agreement',
    text: 'Every member signs the same Margo Membership Agreement. Share it with your legal and IP teams, choose your membership level and identify an authorised signatory. The agreement is non-negotiable: redlines are not accepted.',
    primary: {label: 'What your organisation agrees to', to: '/docs/membership-agreement'},
    secondary: {label: 'Download the agreement (PDF)', to: LINKS.agreementPdf, download: true},
  },
  {
    n: 2, hue: 38, stage: 'Ready to join', title: 'Start your journey',
    text: 'Apply through the LFX enrolment form, naming your Authorised Signatory, Primary Contact and Billing Contact. Once approved, your signatory receives the agreement by DocuSign and the Margo Chair countersigns.',
    primary: {label: 'Apply online', to: LINKS.startJourney, external: true},
    secondary: {label: 'How joining and signing work', to: '/docs/onboarding/joining'},
  },
  {
    n: 3, hue: 140, stage: 'Once the agreement is signed', title: 'Onboard your people',
    text: 'Name a CLA Manager to authorise contributors in EasyCLA. Each person then registers to join the Technical Working Group and gets access to the Margo GitHub organisation, mailing lists and Discourse.',
    primary: {label: 'Onboarding', to: '/docs/onboarding/after-joining'},
    secondary: {label: 'Registration form', to: REGISTRATION_FORM, external: true},
  },
];

const SECTIONS = [
  {kicker: 'Governance', title: 'How Margo is organised', description: 'The Steering Committee, the Technical Working Group and Margo leadership.', to: '/docs/governance/overview'},
  {kicker: 'Governance', title: 'Decision making', description: 'Consensus first, Supermajority when needed, notice periods, appeals and the path from draft to Approved Deliverable.', to: '/docs/governance/decision-making'},
  {kicker: 'Reference', title: 'FAQ', description: 'Short answers before you join, while you join and after you join.', to: '/docs/reference/faq'},
  {kicker: 'Reference', title: 'Glossary', description: 'Defined terms from the agreement and the Margo specification.', to: '/docs/reference/glossary'},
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
        <div className={styles.journey}>
          {JOURNEY.map((j) => (
            <Link key={j.n} to={j.to} className={styles.journeyCard} style={{'--h': j.hue}}>
              <span className={styles.journeyNum}>{j.n}</span>
              <span className={styles.journeyStage}>{j.stage}</span>
              <span className={styles.journeyTitle}>{j.title} →</span>
              <span className={styles.journeyText}>{j.text}</span>
            </Link>
          ))}
        </div>
        <a className={styles.textButton} href="#journey">
          Your journey to membership ↓
        </a>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" className={styles.about}>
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

function OrgJourney() {
  return (
    <section id="journey" className={styles.orgJourney}>
      <div className="container">
        <Heading as="h2">Your journey to membership</Heading>
        <div className={styles.ojGrid}>
          {ORG_JOURNEY.map((j) => (
            <div key={j.n} className={styles.ojCard} style={{'--h': j.hue}}>
              <p className={styles.ojStage}><span className={styles.ojNum}>{j.n}</span>{j.stage}</p>
              <Heading as="h3" className={styles.ojTitle}>{j.title}</Heading>
              <p className={styles.ojText}>{j.text}</p>
              <div className={styles.ojActions}>
                <Link className={styles.ojButton} to={j.primary.to} {...(j.primary.external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
                  {j.primary.label} →
                </Link>
                <Link className={styles.ojLink} to={j.secondary.to}
                  {...(j.secondary.download ? {download: true} : j.secondary.external ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>
                  {j.secondary.label} →
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.ojNotes}>
          <p className={styles.ojNote}>
            <strong>The agreement is non-negotiable.</strong> Every member signs the same documents, as is, so
            redlines, riders and side letters are not accepted. Your legal team can review it in full before you apply,
            and questions are always welcome at <a href="mailto:membership@margo.org">membership@margo.org</a>.
          </p>
          <p className={styles.ojNote}>
            <strong>Contributing binds your organisation.</strong> When your people register for the Technical Working
            Group or contribute, its copyright, patent and licence terms apply to your organisation. Register with your
            work email so your CLA Manager can authorise you in EasyCLA.
          </p>
        </div>
      </div>
    </section>
  );
}

function Ready() {
  return (
    <section id="ready" className={styles.situations}>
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
    <section id="leadership" className={styles.sections}>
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
    <section id="where-are-you" className={styles.situations}>
      <div className="container">
        <Heading as="h2">Where are you?</Heading>
        <p className={styles.lede}>Pick the situation you are in. Each page says what applies, what to do and where the detail is.</p>
        <div className={styles.stageGrid}>
          {STAGE_SITUATIONS.map((st) => (
            <div key={st.n} className={styles.stageCol} style={{'--h': st.hue}}>
              <p className={styles.stageHead}><span className={styles.stageNum}>{st.n}</span>{st.stage}</p>
              {st.items.map((item) => (
                <Link key={item.title} className={styles.stageCard} to={item.to}>
                  <span className={styles.icon} aria-hidden="true">{item.icon}</span>
                  <span className={styles.stageCardTitle}>{item.title}</span>
                  <span className={styles.cta}>{item.cta} →</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sections() {
  return (
    <section id="explore" className={styles.sections}>
      <div className="container">
        <Heading as="h2">Governance and reference</Heading>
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

// "On this page" menu for the cover page. Highlights the section being read.
const PAGE_NAV = [
  {id: 'about', label: 'About this guide'},
  {id: 'journey', label: 'Your journey'},
  {id: 'how-joining-works', label: 'How joining works'},
  {id: 'where-are-you', label: 'Where are you?'},
  {id: 'explore', label: 'Governance and reference'},
  {id: 'leadership', label: 'Margo leadership'},
];

function PageNav() {
  const [active, setActive] = useState(PAGE_NAV[0].id);
  useEffect(() => {
    const els = PAGE_NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (seen.length) setActive(seen[0].target.id);
      },
      {rootMargin: '-90px 0px -55% 0px', threshold: 0},
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  // On small screens the menu is a horizontal chip bar: keep the active chip visible.
  useEffect(() => {
    if (window.innerWidth > 996) return;
    const el = document.querySelector(`nav[aria-label="On this page"] a[href="#${active}"]`);
    const bar = el && el.closest('ol');
    if (bar) bar.scrollTo({left: el.offsetLeft - 16, behavior: 'smooth'});
  }, [active]);
  return (
    <nav className={styles.pageNav} aria-label="On this page">
      <span className={styles.pageNavTitle}>On this page</span>
      <ol>
        {PAGE_NAV.map((n, i) => (
          <li key={n.id}>
            <a href={`#${n.id}`} className={clsx(active === n.id && styles.navActive)} style={{'--h': Math.round(4 + (136 * i) / (PAGE_NAV.length - 1))}}>
              <span className={styles.navNum}>{i + 1}</span>
              {n.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function Home() {
  return (
    <Layout
      title="Governance and Membership"
      description="How Margo is governed, what members sign and how to get started: governance, the Membership Agreement explained section by section, and onboarding.">
      <Hero />
      <main>
        <div className={clsx('container', styles.withNav)}>
          <div className={styles.navCol}>
            <PageNav />
          </div>
          <div className={styles.mainCol}>
            <About />
            <OrgJourney />
            <JoiningFlow />
            <Situations />
            <Sections />
            <Leadership />
          </div>
        </div>
      </main>
    </Layout>
  );
}
