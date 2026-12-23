import React, {useEffect, useRef} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import styles from './styles.module.css';

// One collapsible step of the page-by-page walkthrough.
// action: sign | read | join | nonmember | inactive
const ACTIONS = {
  sign: '✍️ Sign',
  read: '📖 Read',
  join: '🔗 If you Join the TWG',
  nonmember: '👤 Non-members only',
  inactive: '⏸ Not active',
};

export function PageStep({id, step, pages, footer, title, action = 'read', who, children}) {
  const ref = useRef(null);
  useBrokenLinks().collectAnchor(id);
  useEffect(() => {
    // Open the step when someone arrives on its anchor (for example from the page map).
    const openIfTarget = () => {
      if (ref.current && window.location.hash === `#${id}`) {
        ref.current.open = true;
        ref.current.scrollIntoView({block: 'start'});
      }
    };
    openIfTarget();
    window.addEventListener('hashchange', openIfTarget);
    return () => window.removeEventListener('hashchange', openIfTarget);
  }, [id]);
  return (
    <details ref={ref} id={id} className={clsx(styles.step, styles[action])}>
      <summary className={styles.summary}>
        <span className={styles.num}>{step}</span>
        <span className={styles.head}>
          <span className={styles.meta}>
            <span className={styles.pages}>PDF {pages}</span>
            {footer && <span className={styles.footer}>{footer}</span>}
          </span>
          <span className={styles.title}>{title}</span>
        </span>
        <span className={styles.pill}>{ACTIONS[action]}{who ? ` · ${who}` : ''}</span>
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}

// "What it is / What it does / Your action" rows inside a step.
export function StepRow({label, children}) {
  return (
    <div className={styles.row}>
      <span className={styles.rowLabel}>{label}</span>
      <div className={styles.rowBody}>{children}</div>
    </div>
  );
}

// A short "your action on these pages" bar for the clause-by-clause pages.
export function ActionBar({action = 'read', pages, children, to}) {
  return (
    <div className={clsx(styles.bar, styles[action])}>
      <span className={styles.pill}>{ACTIONS[action]}</span>
      <span className={styles.barPages}>PDF {pages}</span>
      <div className={styles.barText}>{children}</div>
      {to && <Link className={styles.barLink} to={`/docs/membership-agreement/what-you-sign/#${to}`}>Walkthrough step →</Link>}
    </div>
  );
}
