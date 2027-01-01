import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// The five stages of the member journey, shown at the top of each journey page.
export const STAGES = [
  {n: 1, label: 'Discover', text: 'What Margo is', to: '/docs/discover', hue: 4},
  {n: 2, label: 'Before you join', text: 'Levels, agreement, IP', to: '/docs/onboarding/membership-levels', hue: 22},
  {n: 3, label: 'Joining', text: 'Apply in LFX and sign', to: '/docs/onboarding/joining', hue: 40},
  {n: 4, label: 'Onboarding', text: 'Get your people access', to: '/docs/onboarding/after-joining', hue: 90},
  {n: 5, label: 'Collaboration', text: 'Releases, GitHub', to: '/docs/onboarding/technical-orientation', hue: 140},
];

// Which stage each page belongs to (by doc id). Pages not listed show no bar.
export const PAGE_STAGE = {
  discover: 1,
  'onboarding/membership-levels': 2,
  'membership-agreement/index': 2,
  'membership-agreement/intellectual-property': 2,
  'onboarding/joining': 3,
  'membership-agreement/what-you-sign': 3,
  'membership-agreement/membership-agreement-form': 3,
  'membership-agreement/project-charter': 3,
  'membership-agreement/working-group-charters': 3,
  'membership-agreement/appendix-c-non-member': 3,
  'membership-agreement/sponsorship-agreement': 3,
  'onboarding/after-joining': 4,
  'onboarding/technical-orientation': 5,
  'onboarding/working-in-github': 5,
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
