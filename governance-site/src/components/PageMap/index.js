import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// One tile per PDF page of the Margo Membership Agreement.
// action: sign | complete | read | join | nonmember | inactive
export const PAGES = [
  {pdf: 1, doc: 'Getting Started', page: 'Cover', action: 'read', to: '#p1'},
  {pdf: 2, doc: 'Membership Agreement', page: '1 of 2', action: 'read', to: '#p2'},
  {pdf: 3, doc: 'Membership Agreement', page: '2 of 2', action: 'sign', note: 'Areas ① ②: every member', to: '#signature-page'},
  {pdf: 4, doc: 'Project Charter', page: '1 of 4', action: 'read', to: '#p4-7'},
  {pdf: 5, doc: 'Project Charter', page: '2 of 4', action: 'read', to: '#p4-7'},
  {pdf: 6, doc: 'Project Charter', page: '3 of 4', action: 'read', to: '#p4-7'},
  {pdf: 7, doc: 'Project Charter', page: '4 of 4', action: 'read', to: '#p4-7'},
  {pdf: 8, doc: 'TWG Charter', page: '1 of 2', action: 'join', to: '#p8-9'},
  {pdf: 9, doc: 'TWG Charter', page: '2 of 2', action: 'join', to: '#p8-9'},
  {pdf: 10, doc: 'Marketing WG Charter', page: '1 of 2', action: 'inactive', to: '#p10-11'},
  {pdf: 11, doc: 'Marketing WG Charter', page: '2 of 2', action: 'inactive', to: '#p10-11'},
  {pdf: 12, doc: 'Appendix A', page: '1 of 2', action: 'join', to: '#p12-16'},
  {pdf: 13, doc: 'Appendix A', page: '2 of 2', action: 'join', to: '#p12-16'},
  {pdf: 14, doc: 'Appendix B', page: '1 of 3', action: 'join', to: '#p12-16'},
  {pdf: 15, doc: 'Appendix B', page: '2 of 3', action: 'join', to: '#p12-16'},
  {pdf: 16, doc: 'Appendix B', page: '3 of 3', action: 'join', to: '#p12-16'},
  {pdf: 17, doc: 'Appendix C', page: '1 of 1', action: 'nonmember', to: '#p17'},
  {pdf: 18, doc: 'Sponsorship Agreement', page: '1 of 2', action: 'read', to: '#p18-19'},
  {pdf: 19, doc: 'Sponsorship Agreement', page: '2 of 2', action: 'sign', note: 'Area ③: Steering & General', to: '#p18-19'},
];

const LEGEND = [
  ['sign', '✍️ Sign (areas 1–3)'],
  ['read', '📖 Read: binds you on signing'],
  ['join', '🔗 Binds you when you Join the TWG'],
  ['nonmember', '👤 Non-members only'],
  ['inactive', '⏸ Not active'],
];

export default function PageMap() {
  return (
    <figure className={styles.wrap} aria-label="Membership Agreement page map">
      <div className={styles.grid}>
        {PAGES.map((p) => (
          <Link key={p.pdf} to={p.to} className={`${styles.tile} ${styles[p.action]}`}>
            <span className={styles.pdf}>p.{p.pdf}</span>
            <span className={styles.doc}>{p.doc}</span>
            <span className={styles.page}>{p.page}</span>
            {p.note && <span className={styles.note}>{p.note}</span>}
          </Link>
        ))}
      </div>
      <figcaption className={styles.legend}>
        {LEGEND.map(([k, l]) => <span key={k}><i className={styles[k]} />{l}</span>)}
      </figcaption>
    </figure>
  );
}
