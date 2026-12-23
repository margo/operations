import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Reusable visual building blocks for the guide pages.
// Every prop is plain data, so pages stay readable in Markdown.

/**
 * Progress colour for step i of n: red (start) → amber → green (done).
 * Returned as an HSL hue so light and dark themes can derive their own shades.
 */
export function progressHue(i, n) {
  if (n <= 1) return 140;
  return Math.round(4 + (136 * i) / (n - 1));
}

/**
 * Who does a step. Role colours are deliberately distinct from the red → amber → green
 * progress colours, so a step shows both: progress (number and top bar) and owner (chip).
 */
export const ROLES = {
  org: {label: 'Joining organisation', color: '#4f46e5'},
  pm: {label: 'Margo PM (Linux Foundation)', color: '#0f766e'},
  lf: {label: 'Linux Foundation (DocuSign)', color: '#00358c'},
  chair: {label: 'Margo Chair', color: '#9333ea'},
  sc: {label: 'Steering Committee', color: '#be185d'},
  twg: {label: 'Technical Working Group', color: '#0369a1'},
  auto: {label: 'Automatic', color: '#475569'},
};

/** Horizontal numbered process, coloured red → amber → green as it progresses.
 *  steps: [{title, who?, text?, to?, optional?}] */
export function Flow({steps, label}) {
  return (
    <div className={styles.flowWrap}>
      <div className={styles.progressBar} aria-hidden="true">
        <span>Start</span><span>Complete</span>
      </div>
      <ol className={styles.flow} aria-label={label || 'Process'}>
        {steps.map((s, i) => {
          const h = progressHue(i, steps.length);
          const inner = (
            <>
              <span className={styles.num}>{i + 1}</span>
              <span className={styles.ftitle}>{s.title}</span>
              {s.role ? (
                <span className={styles.role} style={{'--rc': ROLES[s.role].color}}>
                  <i />{s.who || ROLES[s.role].label}
                </span>
              ) : s.who && <span className={styles.who}>{s.who}</span>}
              {s.text && <span className={styles.ftext}>{s.text}</span>}
              {s.optional && <span className={styles.opt}>Review step</span>}
            </>
          );
          return (
            <li key={s.title} className={`${styles.fstep} ${s.optional ? styles.optional : ''}`}
                style={{'--h': h, '--hn': progressHue(i + 1, steps.length)}}>
              {s.to ? <Link to={s.to} className={styles.flink}>{inner}</Link> : <div className={styles.flink}>{inner}</div>}
            </li>
          );
        })}
      </ol>
      {steps.some((s) => s.role) && (
        <div className={styles.roleLegend}>
          <span className={styles.rlTitle}>Who</span>
          {Array.from(new Set(steps.filter((s) => s.role).map((s) => s.role))).map((r) => (
            <span key={r} style={{'--rc': ROLES[r].color}}><i />{ROLES[r].label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/** The three areas a member completes and signs. Used wherever signing is mentioned. */
export function SignAreas({compact}) {
  const areas = [
    {n: 1, title: 'Membership Level', where: 'Membership Agreement · Page 2 of 2 (PDF p. 3)', who: 'Every member', text: 'Steering Member, General Member or Contributor.'},
    {n: 2, title: 'Member signature block', where: 'Membership Agreement · Page 2 of 2 (PDF p. 3)', who: 'Every member', text: 'Signature, name, title, company, email and the **full postal address**: street, town or city, postcode and country. A region or country alone is not accepted.'},
    {n: 3, title: 'Sponsorship Agreement signature', where: 'Sponsorship Agreement · Page 2 of 2 (PDF p. 19)', who: 'Steering and General Members', text: 'Fund Participant, sponsorship level and signature. The Linux Foundation countersigns.'},
  ];
  const md = (t) => t.split('**').map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x));
  return (
    <div className={`${styles.sign} ${compact ? styles.signCompact : ''}`}>
      <div className={styles.signHead}>✍️ Three areas to complete and sign</div>
      <div className={styles.signGrid}>
        {areas.map((a) => (
          <div key={a.n} className={styles.signArea}>
            <span className={styles.signNum}>{a.n}</span>
            <span className={styles.signTitle}>{a.title}</span>
            <span className={styles.signWhere}>{a.where}</span>
            <span className={styles.signWho}>{a.who}</span>
            {!compact && <span className={styles.signText}>{md(a.text)}</span>}
          </div>
        ))}
      </div>
      {compact && <div className={styles.signFoot}>Use the <strong>full postal address</strong> in area 2, not just a region or country. <Link to="/docs/membership-agreement/what-you-sign#three-areas">Details</Link></div>}
    </div>
  );
}

/** Key-fact tiles. items: [{value, label, note?}] */
export function Facts({items}) {
  return (
    <div className={styles.facts}>
      {items.map((f) => (
        <div key={f.label} className={styles.fact}>
          <span className={styles.fvalue}>{f.value}</span>
          <span className={styles.flabel}>{f.label}</span>
          {f.note && <span className={styles.fnote}>{f.note}</span>}
        </div>
      ))}
    </div>
  );
}

/** Icon cards. items: [{icon, title, text, to?}] */
export function Cards({items, cols}) {
  return (
    <div className={styles.cards} style={cols ? {'--cols': cols} : undefined}>
      {items.map((c) => {
        const body = (
          <>
            {c.icon && <span className={styles.cicon} aria-hidden="true">{c.icon}</span>}
            <span className={styles.ctitle}>{c.title}</span>
            {c.text && <span className={styles.ctext}>{c.text}</span>}
            {c.points && <ul className={styles.cpoints}>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>}
          </>
        );
        return c.to
          ? <Link key={c.title} to={c.to} className={`${styles.card} ${styles.cardLink}`}>{body}</Link>
          : <div key={c.title} className={styles.card}>{body}</div>;
      })}
    </div>
  );
}

/** Membership pricing cards. tiers: [{name, price, period?, highlight?, points: []}] */
export function Pricing({tiers}) {
  return (
    <div className={styles.pricing}>
      {tiers.map((t) => (
        <div key={t.name} className={`${styles.tier} ${t.highlight ? styles.tierHi : ''}`}>
          <span className={styles.tname}>{t.name}</span>
          <span className={styles.tprice}>{t.price}</span>
          <span className={styles.tperiod}>{t.period || 'per year'}</span>
          <ul>{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

/** Yes/no decision path. start, question, yes, no, then (optional second step after no) */
export function Decision({start, question, yes, no, question2, yes2, no2}) {
  return (
    <div className={styles.decision} role="img" aria-label={`${start}. ${question} Yes: ${yes}. No: ${no}.`}>
      <div className={styles.dstart}>{start}</div>
      <div className={styles.darrow}>↓</div>
      <div className={styles.dq}>{question}</div>
      <div className={styles.dbranches}>
        <div className={styles.dyes}><span className={styles.dtag}>Yes</span>{yes}</div>
        <div className={styles.dno}>
          <span className={styles.dtag}>No</span>{no}
          {question2 && (
            <>
              <div className={styles.darrow}>↓</div>
              <div className={styles.dq}>{question2}</div>
              <div className={styles.dbranches}>
                <div className={styles.dyes}><span className={styles.dtag}>Yes</span>{yes2}</div>
                <div className={styles.dfail}><span className={styles.dtag}>No</span>{no2}</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/** One-paragraph summary at the top of a page. */
export function Summary({children}) {
  return <div className={styles.summary}><span className={styles.slabel}>In short</span>{children}</div>;
}
