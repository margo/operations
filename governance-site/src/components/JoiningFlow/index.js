import React, {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {ACTORS, STEPS, STAGES} from './steps';
import styles from './styles.module.css';
import {progressHue} from '../Visual';

// Desktop grid position of each step (snaking left-right, right-left, left-right).
const POS = [[1,1],[1,3],[1,5],[3,5],[3,3],[3,1],[5,1],[5,3],[5,5]];
const ARROWS = [
  {r:1,c:2,t:'→'},{r:1,c:4,t:'→'},{r:2,c:5,t:'↓'},
  {r:3,c:4,t:'←'},{r:3,c:2,t:'←'},{r:4,c:1,t:'↓'},
  {r:5,c:2,t:'→'},{r:5,c:4,t:'→'},
];

function Diagram({filter, onPick}) {
  return (
    <div className={styles.diagram} role="group" aria-label="Joining process diagram">
      {STEPS.map((s, i) => {
        const dim = filter !== 'all' && filter !== s.actor;
        return (
          <button
            key={s.title}
            type="button"
            data-actor={s.actor}
            className={clsx(styles.dnode, dim && styles.dim)}
            style={{'--r': POS[i][0], '--c': POS[i][1], '--h': progressHue(i, STEPS.length)}}
            onClick={() => onPick(i)}>
            <span className={styles.dnum}>{i + 1}</span>
            <span className={styles.dtitle}>{s.title}</span>
            <span className={styles.dwho}><span className={styles.dot} />{ACTORS[s.actor].label}</span>
          </button>
        );
      })}
      {ARROWS.map((a) => (
        <span key={`${a.r}-${a.c}`} className={styles.darrow} style={{'--r': a.r, '--c': a.c}} aria-hidden="true">{a.t}</span>
      ))}
    </div>
  );
}

// The detail of one step, shown front and centre with previous / next controls.
function StepDialog({index, order, onClose, onGo}) {
  const s = STEPS[index];
  const actor = ACTORS[s.actor];
  const pos = order.indexOf(index);
  const prev = pos > 0 ? order[pos - 1] : null;
  const next = pos < order.length - 1 ? order[pos + 1] : null;
  const ref = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prev !== null) onGo(prev);
      if (e.key === 'ArrowRight' && next !== null) onGo(next);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, onClose, onGo]);

  useEffect(() => {
    if (ref.current) ref.current.focus();
  }, [index]);

  useEffect(() => {
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  return createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="joining-step-title"
        data-actor={s.actor}
        className={styles.dialog}
        style={{'--h': progressHue(index, STEPS.length)}}
        onClick={(e) => e.stopPropagation()}>
        <div className={styles.dialogTop}>
          <span className={styles.dialogStage}>Stage {s.stage} · {STAGES[s.stage]}</span>
          <span className={styles.dialogCount}>Step {index + 1} of {STEPS.length}</span>
          <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>×</button>
        </div>
        <div className={styles.dialogDots} role="group" aria-label="Go to step">
          {STEPS.map((d, i) => (
            <button
              key={d.title}
              type="button"
              aria-label={`Step ${i + 1}: ${d.title}`}
              aria-current={i === index ? 'step' : undefined}
              className={clsx(styles.ddot, i === index && styles.ddotActive, !order.includes(i) && styles.ddotDim)}
              style={{'--h': progressHue(i, STEPS.length)}}
              onClick={() => onGo(i)}
            />
          ))}
        </div>

        <div className={styles.dialogHead}>
          <span className={styles.dialogNum}>{index + 1}</span>
          <div>
            <h3 id="joining-step-title" className={styles.dialogTitle}>{s.title}</h3>
            <span className={styles.badge}><span className={styles.dot} />{actor.label}</span>
          </div>
        </div>
        <p className={styles.dialogSummary}>{s.summary}</p>

        <p className={styles.todoLabel}>What happens</p>
        <ul className={styles.todo}>
          {s.todo.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {s.links.length > 0 && (
          <div className={styles.links}>
            {s.links.map((l) => (
              <Link key={l.to} className={styles.linkBtn} to={l.to} onClick={onClose}>
                {l.label} →
              </Link>
            ))}
          </div>
        )}

        <div className={styles.dialogNav}>
          <button type="button" className={styles.navBtn} disabled={prev === null} onClick={() => onGo(prev)}>
            <span aria-hidden="true">←</span>
            <span className={styles.navText}>
              <span className={styles.navLabel}>Previous</span>
              {prev !== null && <span className={styles.navTitle}>{prev + 1}. {STEPS[prev].title}</span>}
            </span>
          </button>
          <button type="button" className={clsx(styles.navBtn, styles.navNext)} disabled={next === null} onClick={() => onGo(next)}>
            <span className={styles.navText}>
              <span className={styles.navLabel}>Next</span>
              {next !== null && <span className={styles.navTitle}>{next + 1}. {STEPS[next].title}</span>}
            </span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default function JoiningFlow() {
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState('all');
  const order = STEPS.map((s, i) => i).filter((i) => filter === 'all' || STEPS[i].actor === filter);
  const close = useCallback(() => setActive(null), []);
  const go = useCallback((i) => setActive(i), []);

  return (
    <section id="how-joining-works" className={styles.flow}>
      <div className="container">
        <h2 className={styles.heading}>How joining works</h2>
        <p className={styles.lede}>
          Nine steps in three stages: <strong>before you join</strong>, <strong>joining</strong> (apply and sign) and <strong>onboarding</strong>.
          Select a step to open it, then use the arrows to move through the process. Pick a role to see only its steps.
        </p>

        <div className={styles.controls}>
          <div className={styles.chips} role="group" aria-label="Filter by role">
            <button
              type="button"
              className={clsx(styles.chip, filter === 'all' && styles.chipActive)}
              onClick={() => setFilter('all')}>
              Everyone
            </button>
            {Object.entries(ACTORS).map(([key, a]) => (
              <button
                key={key}
                type="button"
                data-actor={key}
                className={clsx(styles.chip, styles.actorChip, filter === key && styles.chipActive)}
                aria-pressed={filter === key}
                onClick={() => setFilter(filter === key ? 'all' : key)}>
                <span className={styles.dot} />
                {a.label}
              </button>
            ))}
          </div>
          <button type="button" className={styles.expandAll} onClick={() => setActive(order[0])}>
            Start at step {order[0] + 1} →
          </button>
        </div>

        <div className={styles.progressBar} aria-hidden="true"><span>1 · Before you join</span><span>2 · Joining: apply and sign</span><span>3 · Onboarding</span></div>
        <Diagram filter={filter} onPick={go} />

        <p className={styles.footnote}>
          Questions at any step: <a href="mailto:membership@margo.org">membership@margo.org</a>. Timings depend mostly on your organisation's internal review.
        </p>
      </div>
      {active !== null && <StepDialog index={active} order={order.includes(active) ? order : STEPS.map((_, i) => i)} onClose={close} onGo={go} />}
    </section>
  );
}
