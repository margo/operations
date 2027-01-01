import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Compact tiles that open their detail in a centred card.
// Usage in MDX:
//   <InfoCards cols={3}>
//   <InfoCard id="patents" icon="🧾" title="Patents" summary="Royalty-free, with exclusions">
//   ...markdown...
//   </InfoCard>
//   </InfoCards>
// tone: sign | read | join | nonmember | inactive | org | lf | neutral (default), or hue={0–360}.

const TONES = {
  sign: 140, read: 215, join: 38, nonmember: 265, inactive: null, neutral: 215,
};
const TONE_LABEL = {
  sign: '✍️ Sign', read: '📖 Read', join: '🔗 If you Join the TWG', nonmember: '👤 Non-members only', inactive: '⏸ Not active',
};

// "What the agreement says" list: each line with the clause it comes from.
export function Says({items = [], title = 'What the agreement says'}) {
  return (
    <div className={styles.says}>
      <p className={styles.saysTitle}>{title}</p>
      <ul>
        {items.map((it) => (
          <li key={it.text}>
            <span>{it.text}</span>
            {it.ref && (it.to
              ? <Link className={styles.ref} to={it.to}>{it.ref}</Link>
              : <span className={styles.ref}>{it.ref}</span>)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function InfoCard({children}) {
  // Rendered by InfoCards; on its own it simply shows its content.
  return <>{children}</>;
}

function Anchor({id}) {
  useBrokenLinks().collectAnchor(id);
  return null;
}

function hueFor(p) {
  if (typeof p.hue === 'number') return p.hue;
  const t = TONES[p.tone || 'neutral'];
  return t === undefined ? 215 : t;
}

function Dialog({cards, index, onClose, onGo, label}) {
  const c = cards[index].props;
  const ref = useRef(null);
  const prev = index > 0 ? index - 1 : null;
  const next = index < cards.length - 1 ? index + 1 : null;
  const hue = hueFor(c);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prev !== null) onGo(prev);
      if (e.key === 'ArrowRight' && next !== null) onGo(next);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, onClose, onGo]);
  useEffect(() => { if (ref.current) { ref.current.focus(); ref.current.scrollTop = 0; } }, [index]);
  useEffect(() => {
    const o = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = o; };
  }, []);

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={c.title}
        className={clsx(styles.dialog, c.tone === 'inactive' && styles.grey)}
        style={{'--h': hue}}
        onClick={(e) => e.stopPropagation()}>
        <div className={styles.top}>
          {c.kicker && <span className={styles.kicker}>{c.kicker}</span>}
          {c.note && <span className={styles.note}>{c.note}</span>}
          {c.tone && TONE_LABEL[c.tone] && <span className={styles.pill}>{TONE_LABEL[c.tone]}{c.who ? ` · ${c.who}` : ''}</span>}
          <span className={styles.count}>{label ? `${label} · ` : ''}{index + 1} of {cards.length}</span>
          <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>×</button>
        </div>
        <div className={styles.dots}>
          {cards.map((card, i) => (
            <button key={card.props.id || i} type="button" aria-label={card.props.title}
              className={clsx(styles.dot, i === index && styles.dotActive)}
              style={{'--h': hueFor(card.props)}} onClick={() => onGo(i)} />
          ))}
        </div>
        <div className={styles.head}>
          {c.num ? <span className={styles.num}>{c.num}</span> : c.icon ? <span className={styles.icon}>{c.icon}</span> : null}
          <div>
            <h3 className={styles.title}>{c.title}</h3>
            {c.summary && <p className={styles.summary}>{c.summary}</p>}
          </div>
        </div>
        <div className={styles.body}>{c.children}</div>
        <div className={styles.nav}>
          <button type="button" className={styles.navBtn} disabled={prev === null} onClick={() => onGo(prev)}>
            <span aria-hidden="true">←</span>
            <span className={styles.navText}><span className={styles.navLabel}>Previous</span>
              {prev !== null && <span className={styles.navTitle}>{cards[prev].props.title}</span>}</span>
          </button>
          <button type="button" className={clsx(styles.navBtn, styles.navNext)} disabled={next === null} onClick={() => onGo(next)}>
            <span className={styles.navText}><span className={styles.navLabel}>Next</span>
              {next !== null && <span className={styles.navTitle}>{cards[next].props.title}</span>}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function InfoCards({children, cols = 3, label, search}) {
  const all = React.Children.toArray(children).filter((el) => el && el.props && el.props.title);
  const [q, setQ] = useState('');
  const [texts, setTexts] = useState([]);
  const [active, setActive] = useState(null);
  const copyRef = useRef(null);
  useEffect(() => {
    if (copyRef.current) setTexts(Array.from(copyRef.current.children).map((n) => n.textContent.toLowerCase()));
  }, []);
  const needle = q.trim().toLowerCase();
  const cards = needle
    ? all.filter((c, i) => `${c.props.title} ${c.props.summary || ''} ${c.props.tags || ''} ${texts[i] || ''}`.toLowerCase().includes(needle))
    : all;
  const close = useCallback(() => {
    setActive(null);
    if (window.location.hash && cards.some((c) => `#${c.props.id}` === window.location.hash)) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, [cards]);
  const go = useCallback((i) => setActive(i), []);

  // Open a card when someone arrives on its anchor (from another page or a link).
  useEffect(() => {
    const openFromHash = () => {
      const i = cards.findIndex((c) => c.props.id && `#${c.props.id}` === window.location.hash);
      if (i < 0 && window.location.hash) {
        // A link inside a card pointed elsewhere on the page: close this card.
        setActive(null);
        return;
      }
      if (i >= 0) {
        setActive(i);
        const el = document.getElementById(cards[i].props.id);
        if (el) el.scrollIntoView({block: 'center'});
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    // Arriving from a search result: open the first card containing the highlighted term.
    let t;
    if (window.location.search.includes('_highlight=')) {
      t = setTimeout(() => {
        const copy = copyRef.current;
        if (!copy) return;
        const i = Array.from(copy.children).findIndex((sec) => sec.querySelector('mark'));
        if (i >= 0) setActive(i);
      }, 700);
    }
    return () => { window.removeEventListener('hashchange', openFromHash); clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {search && (
        <input
          type="search"
          className={styles.search}
          placeholder={search}
          value={q}
          onChange={(e) => { setQ(e.target.value); setActive(null); }}
          aria-label="Filter topics"
        />
      )}
      {search && needle && cards.length === 0 && (
        <p className={styles.none}>No topic matches “{q}”. Try the search box at the top of the page, the <Link to="/docs/reference/faq">FAQ</Link> or the <Link to="/docs/reference/glossary">glossary</Link>.</p>
      )}
      <div className={styles.grid} style={{'--cols': cols}}>
        {cards.map((card, i) => {
          const p = card.props;
          return (
            <button key={p.id || i} id={p.id} type="button"
              className={clsx(styles.tile, p.tone === 'inactive' && styles.grey, p.tone === 'sign' && styles.signTile)}
              style={{'--h': hueFor(p)}} onClick={() => setActive(i)} aria-haspopup="dialog">
              {p.id && <Anchor id={p.id} />}
              <span className={styles.tileTop}>
                {p.num ? <span className={styles.tileNum}>{p.num}</span> : p.icon ? <span className={styles.tileIcon}>{p.icon}</span> : null}
                {p.kicker && <span className={styles.tileKicker}>{p.kicker}</span>}
              </span>
              <span className={styles.tileTitle}>{p.title}</span>
              {p.summary && <span className={styles.tileSummary}>{p.summary}</span>}
              <span className={styles.tileMore}>{p.tone && TONE_LABEL[p.tone] ? TONE_LABEL[p.tone] : 'Open'} →</span>
            </button>
          );
        })}
      </div>
      {/* Card content, hidden, so the site search indexes it. */}
      <div hidden ref={copyRef} className={styles.searchCopy}>
        {all.map((card, i) => (
          <section key={card.props.id || i}>
            <h4>{card.props.title}</h4>
            {card.props.summary && <p>{card.props.summary}</p>}
            {card.props.children}
          </section>
        ))}
      </div>
      {active !== null && <Dialog cards={cards} index={active} onClose={close} onGo={go} label={label} />}
    </>
  );
}
