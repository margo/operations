import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Margo organisational structure. Edit the items to change the chart.
const TOP = {title: 'Steering Committee', note: 'One designee per Steering Member · governs the Project', to: '/docs/governance/steering-committee'};
const WG = {title: 'Technical Working Group', note: 'Specification, reference implementation, compliance', to: '/docs/governance/working-groups#technical-working-group'};

function Node({item, kind}) {
  return (
    <Link to={item.to} className={`${styles.node} ${styles[kind]}`}>
      <span className={styles.ntitle}>{item.title}</span>
      {item.note && <span className={styles.nnote}>{item.note}</span>}
    </Link>
  );
}

export default function OrgChart() {
  return (
    <figure className={styles.chart} aria-label="Margo organisational structure">
      <div className={styles.row}><Node item={TOP} kind="sc" /></div>
      <div className={styles.connector} aria-hidden="true" />
      <div className={styles.row}><Node item={WG} kind="wg" /></div>
      <figcaption className={styles.legend}>
        <span><i className={styles.kSc} /> Governing body</span>
        <span><i className={styles.kWg} /> Working Group (chartered)</span>
      </figcaption>
    </figure>
  );
}
