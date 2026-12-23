import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// The three stages of the member journey, shown at the top of each journey page.
export const STAGES = [
  {n: 1, label: 'Before you join', text: 'Levels, the agreement, IP', to: '/docs/onboarding/membership-levels', hue: 4},
  {n: 2, label: 'Joining', text: 'Apply in LFX and sign', to: '/docs/onboarding/joining', hue: 38},
  {n: 3, label: 'Onboarding', text: 'Get your people set up', to: '/docs/onboarding/after-joining', hue: 140},
];

// Which stage each page belongs to (by doc id). Pages not listed show no bar.
export const PAGE_STAGE = {
  'onboarding/membership-levels': 1,
  'membership-agreement/index': 1,
  'membership-agreement/intellectual-property': 1,
  'onboarding/joining': 2,
  'membership-agreement/what-you-sign': 2,
  'membership-agreement/membership-agreement-form': 2,
  'membership-agreement/project-charter': 2,
  'membership-agreement/working-group-charters': 2,
  'membership-agreement/appendix-c-non-member': 2,
  'membership-agreement/sponsorship-agreement': 2,
  'onboarding/after-joining': 3,
  'onboarding/technical-orientation': 3,
};

export default function StageBar({current}) {
  return (
    <nav className={styles.bar} aria-label="Member journey">
      <span className={styles.label}>Your journey</span>
      <ol className={styles.list}>
        {STAGES.map((s) => (
          <li key={s.n} className={clsx(styles.item, s.n === current && styles.active, s.n < current && styles.done)} style={{'--h': s.hue}}>
            <Link to={s.to} className={styles.link} aria-current={s.n === current ? 'step' : undefined}>
              <span className={styles.num}>{s.n < current ? '✓' : s.n}</span>
              <span className={styles.text}>
                <span className={styles.name}>{s.label}</span>
                <span className={styles.sub}>{s.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
