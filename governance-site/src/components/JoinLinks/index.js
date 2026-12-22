import React from 'react';
import Link from '@docusaurus/Link';
import {LINKS} from '../JoiningFlow/steps';
import styles from './styles.module.css';

const ITEMS = [
  {icon: '📄', title: 'Download the agreement', text: 'Non-executable copy for your legal review (PDF).', to: LINKS.agreementPdf, download: true},
  {icon: '⭐', title: 'Membership benefits', text: 'Levels, benefits and fees on margo.org.', to: LINKS.benefits},
  {icon: '🚀', title: 'Start your journey now', text: 'Apply through the LFX AutoJoin tool.', to: LINKS.startJourney, primary: true},
];

export default function JoinLinks() {
  return (
    <div className={styles.grid}>
      {ITEMS.map((i) => (
        <Link key={i.title} to={i.to} className={`${styles.card} ${i.primary ? styles.primary : ''}`}
          {...(i.download ? {download: true} : {target: '_blank', rel: 'noopener noreferrer'})}>
          <span className={styles.icon} aria-hidden="true">{i.icon}</span>
          <span className={styles.title}>{i.title} →</span>
          <span className={styles.text}>{i.text}</span>
        </Link>
      ))}
    </div>
  );
}
