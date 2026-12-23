import React, {useEffect, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import styles from './styles.module.css';

// "On this page" menu in the top bar, on every page.
// Lists the current page's sections (doc h2 headings, or the cover page's
// labelled sections), highlights the one being read, and jumps on click.
function collect() {
  const doc = document.querySelectorAll('.theme-doc-markdown h2[id]');
  if (doc.length) return Array.from(doc).map((h) => ({id: h.id, label: h.textContent.replace(/​/g, '').trim()}));
  const nav = document.querySelectorAll('nav[aria-label="On this page"] a[href^="#"]');
  return Array.from(nav).map((a) => ({id: a.getAttribute('href').slice(1), label: a.textContent.replace(/^\d+/, '').trim()}));
}

export default function OnThisPage({mobile}) {
  const {pathname} = useLocation();
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    setOpen(false);
    const t = setTimeout(() => setItems(collect()), 150);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (!items.length) return undefined;
    const onScroll = () => {
      let cur = items[0].id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.3) cur = it.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, []);

  if (mobile || items.length < 2) return null;
  const current = items.find((i) => i.id === active);

  return (
    <div className={styles.wrap} ref={ref}>
      <button type="button" className={styles.button} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
        <span className={styles.icon} aria-hidden="true">☰</span>
        <span className={styles.label}>On this page</span>
        {current && <span className={styles.current}>{current.label}</span>}
        <span className={styles.caret} aria-hidden="true">▾</span>
      </button>
      {open && (
        <ol className={styles.menu}>
          {items.map((it, i) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className={it.id === active ? styles.active : undefined}
                style={{'--h': Math.round(4 + (136 * i) / Math.max(items.length - 1, 1))}}
                onClick={() => setOpen(false)}>
                <span className={styles.num}>{i + 1}</span>
                {it.label}
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
