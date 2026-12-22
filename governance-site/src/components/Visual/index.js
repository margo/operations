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
              {s.who && <span className={styles.who}>{s.who}</span>}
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
