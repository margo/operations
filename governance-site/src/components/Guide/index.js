import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// At-a-glance panel for process pages (pattern from the Appia guidelines).
// Props: who, when, goal, steps[{text, to?, label?}], next?: {label, to}, trouble?: string[]
export function QuickGuide({who, when, goal, steps = [], next, trouble}) {
  return (
    <div className={styles.guide}>
      <div className={styles.meta}>
        {who && <div><span className={styles.k}>Who</span><span className={styles.v}>{who}</span></div>}
        {when && <div><span className={styles.k}>When</span><span className={styles.v}>{when}</span></div>}
        {goal && <div className={styles.goal}><span className={styles.k}>Goal</span><span className={styles.v}>{goal}</span></div>}
      </div>
      {steps.length > 0 && (
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.text} style={{'--h': Math.round(4 + (136 * i) / Math.max(steps.length - 1, 1))}}>
              <span className={styles.n}>{i + 1}</span>
              <span className={styles.t}>
                {s.text}
                {s.to && <Link className={styles.chip} to={s.to}>{s.label || 'Details'} →</Link>}
              </span>
            </li>
          ))}
        </ol>
      )}
      {trouble && trouble.length > 0 && (
        <div className={styles.trouble}>
          <strong>If it goes wrong</strong>
          <ul>{trouble.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      )}
      {next && <Link className={styles.next} to={next.to}>Next: {next.label} →</Link>}
    </div>
  );
}

// "What the agreement requires" panel: numbered points, each with its clause (pattern from the JDF guide).
// Props: title, summary, items[{text, ref?, to?}], watch?: string[]
export function Must({title = 'What the agreement requires', summary, items = [], watch}) {
  return (
    <div className={styles.must}>
      <div className={styles.mustHead}><span className={styles.badge}>Must</span><strong>{title}</strong></div>
      {summary && <p className={styles.summary}>{summary}</p>}
      <ol className={styles.items}>
        {items.map((it, i) => (
          <li key={it.text}>
            <span className={styles.mn}>{i + 1}</span>
            <span className={styles.t}>
              {it.text}
              {it.ref && (it.to
                ? <Link className={styles.ref} to={it.to}>{it.ref}</Link>
                : <span className={styles.ref}>{it.ref}</span>)}
            </span>
          </li>
        ))}
      </ol>
      {watch && watch.length > 0 && (
        <div className={styles.watch}>
          <strong>Common misunderstandings</strong>
          <ul>{watch.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

// Tick list with progress, remembered in this browser only (pattern from the JDF guide).
export function Checklist({id, title, items = []}) {
  const key = `margo-checklist-${id}`;
  const [done, setDone] = useState([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(key) || '[]');
      if (Array.isArray(saved)) setDone(saved);
    } catch (e) { /* storage unavailable: works for this visit only */ }
  }, [key]);
  const save = (next) => {
    setDone(next);
    try { window.localStorage.setItem(key, JSON.stringify(next)); } catch (e) { /* ignore */ }
  };
  const toggle = (i) => save(done.includes(i) ? done.filter((d) => d !== i) : [...done, i]);
  const count = done.filter((i) => i < items.length).length;
  const pct = items.length ? (count / items.length) * 100 : 0;
  return (
    <div className={styles.check}>
      <div className={styles.checkHead}>
        <strong>{title}</strong>
        <span className={styles.count}>{count} of {items.length} done</span>
        <button type="button" className={styles.reset} onClick={() => save([])}>Start again</button>
      </div>
      <div className={styles.bar}><span style={{width: `${pct}%`, '--h': Math.round(4 + 1.36 * pct)}} /></div>
      <ul>
        {items.map((it, i) => (
          <li key={it.text} className={done.includes(i) ? styles.done : undefined}>
            <label>
              <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} />
              <span>{it.text}</span>
            </label>
            {it.to && <Link className={styles.chip} to={it.to}>{it.label || 'Details'} →</Link>}
          </li>
        ))}
      </ul>
      <p className={styles.note}>Ticks are saved in this browser only.</p>
    </div>
  );
}

// Filters the page's collapsible questions or table rows as you type (pattern from the Appia FAQ).
export function Filter({placeholder = 'Type a word', target = 'details', noun = 'item'}) {
  const [q, setQ] = useState('');
  const [count, setCount] = useState(null);
  const ref = useRef(null);
  useEffect(() => {
    const article = ref.current && ref.current.closest('article');
    if (!article) return;
    const sel = target === 'rows' ? '.markdown table tbody tr' : '.markdown details';
    const items = Array.from(article.querySelectorAll(sel));
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((el) => {
      const hit = words.every((w) => el.textContent.toLowerCase().includes(w));
      el.style.display = hit ? '' : 'none';
      if (hit) shown += 1;
    });
    if (target !== 'rows') {
      Array.from(article.querySelectorAll('.markdown h2')).forEach((h) => {
        let el = h.nextElementSibling;
        let any = false;
        while (el && el.tagName !== 'H2') {
          if (el.tagName === 'DETAILS' && el.style.display !== 'none') any = true;
          el = el.nextElementSibling;
        }
        h.style.display = any || !words.length ? '' : 'none';
      });
    }
    setCount(words.length ? shown : null);
  }, [q, target]);
  return (
    <div className={styles.filter} ref={ref}>
      <input type="search" className={styles.input} placeholder={placeholder} value={q}
        onChange={(e) => setQ(e.target.value)} aria-label={`Filter ${noun}s`} />
      <span className={styles.fcount} aria-live="polite">
        {count === null ? '' : `${count} matching ${noun}${count === 1 ? '' : 's'}`}
      </span>
    </div>
  );
}
