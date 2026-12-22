import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Margo organisational structure. Edit the arrays to change the chart.
const TOP = {title: 'Steering Committee', note: 'Governs the Project', to: '/docs/governance/steering-committee'};
const UNDER_SC = [
  {title: 'Technical Working Group', kind: 'wg', to: '/docs/governance/working-groups#technical-working-group'},
  {title: 'Marketing Working Group', kind: 'wg', to: '/docs/governance/working-groups#marketing-working-group'},
  {title: 'Product Management Team', kind: 'fg', note: 'Focus Group of the SC', to: '/docs/governance/focus-groups#product-management-team'},
];
const UNDER_TWG = ['Security', 'App Package Definition', 'App Observability', 'Device Requirements', 'Workload Orchestration Agent Interface'];

function Node({item, kind}) {
  return (
    <Link to={item.to} className={`${styles.node} ${styles[kind || item.kind]}`}>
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
      <div className={`${styles.row} ${styles.branch}`}>
        {UNDER_SC.map((n) => <Node key={n.title} item={n} />)}
      </div>
      <div className={styles.subhead}>Technical Working Group Focus Groups</div>
      <div className={`${styles.row} ${styles.small}`}>
        {UNDER_TWG.map((t) => (
          <Node key={t} item={{title: t, to: '/docs/governance/focus-groups'}} kind="fg" />
        ))}
      </div>
      <figcaption className={styles.legend}>
        <span><i className={styles.kSc} /> Governing body</span>
        <span><i className={styles.kWg} /> Working Group (chartered)</span>
        <span><i className={styles.kFg} /> Focus Group</span>
        <span className={styles.confirm}>Structure as at 2024 org chart. TO CONFIRM current Focus Groups.</span>
      </figcaption>
    </figure>
  );
}
