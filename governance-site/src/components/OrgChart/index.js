import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Margo organisational structure. Edit the items to change the chart.
const TOP = {title: 'Steering Committee', note: 'One designee per Steering Member · governs the Project', to: '/docs/governance/overview#steering-committee'};
const PMC = {title: 'Product Management Committee', note: 'Steering Committee members', to: '/docs/governance/overview#product-management-committee'};
const WGS = [
  {title: 'Technical Working Group', note: 'Specification, reference implementation, compliance', to: '/docs/governance/working-groups'},
  {title: 'Marketing Working Group', note: 'Marketing and communications', to: '/docs/governance/overview#marketing-working-group'},
];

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
      <div className={styles.topRow}>
        <div className={styles.scCell}><Node item={TOP} kind="sc" /></div>
        <div className={styles.pmcCell}>
          <span className={styles.dashed} aria-hidden="true"><span>reports to</span></span>
          <Node item={PMC} kind="pmc" />
        </div>
      </div>
      <div className={styles.connector} aria-hidden="true" />
      <div className={styles.wgRow}>
        {WGS.map((w) => <Node key={w.title} item={w} kind="wg" />)}
      </div>
      <figcaption className={styles.legend}>
        <span><i className={styles.kSc} /> Governing body</span>
        <span><i className={styles.kPmc} /> Committee of Steering Committee members</span>
        <span><i className={styles.kWg} /> Working Group (chartered)</span>
      </figcaption>
    </figure>
  );
}
