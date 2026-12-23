import React, {useState} from 'react';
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

export default function JoiningFlow() {
  const [open, setOpen] = useState(new Set());
  const [filter, setFilter] = useState('all');

  const toggle = (i) => {
    const next = new Set(open);
    next.has(i) ? next.delete(i) : next.add(i);
    setOpen(next);
  };
  const allOpen = open.size === STEPS.length;
  const pick = (i) => {
    setOpen(new Set([...open, i]));
    setTimeout(() => {
      const el = document.getElementById(`step-${i + 1}`);
      if (el) el.scrollIntoView({behavior: 'smooth', block: 'center'});
    }, 50);
  };

  return (
    <section id="how-joining-works" className={styles.flow}>
      <div className="container">
        <h2 className={styles.heading}>How joining works</h2>
        <p className={styles.lede}>
          Nine steps in three stages: <strong>before you join</strong>, <strong>joining</strong> (apply and sign) and <strong>onboarding</strong>.
          Select a step to see what happens, or pick a role to see only its steps.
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
          <button
            type="button"
            className={styles.expandAll}
            onClick={() => setOpen(allOpen ? new Set() : new Set(STEPS.map((_, i) => i)))}>
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className={styles.progressBar} aria-hidden="true"><span>1 · Before you join</span><span>2 · Joining: apply and sign</span><span>3 · Onboarding</span></div>
        <Diagram filter={filter} onPick={pick} />

        <ol className={styles.steps}>
          {STEPS.map((s, i) => {
            const actor = ACTORS[s.actor];
            const isOpen = open.has(i);
            const dim = filter !== 'all' && filter !== s.actor;
            return (
              <li
                key={s.title}
                id={`step-${i + 1}`}
                data-actor={s.actor}
                style={{'--h': progressHue(i, STEPS.length), '--hn': progressHue(i + 1, STEPS.length)}}
                className={clsx(styles.step, dim && styles.dim, isOpen && styles.open)}>
                <div className={styles.node} aria-hidden="true">{i + 1}</div>
                <div className={styles.card}>
                  <button
                    type="button"
                    className={styles.cardHead}
                    aria-expanded={isOpen}
                    onClick={() => toggle(i)}>
                    <span className={styles.titleBlock}>
                      <span className={styles.stage}>Stage {s.stage} · {STAGES[s.stage]}</span>
                      <span className={styles.stepTitle}>{s.title}</span>
                      <span className={styles.summary}>{s.summary}</span>
                    </span>
                    <span className={styles.badge}>
                      <span className={styles.dot} />
                      {actor.label}
                    </span>
                    <span className={clsx(styles.chev, isOpen && styles.chevOpen)} aria-hidden="true">▾</span>
                  </button>
                  {isOpen && (
                    <div className={styles.body}>
                      <p className={styles.todoLabel}>What happens</p>
                      <ul className={styles.todo}>
                        {s.todo.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <div className={styles.links}>
                        {s.links.map((l) => (
                          <Link key={l.to} className={styles.linkBtn} to={l.to}>
                            {l.label} →
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <p className={styles.footnote}>
          Questions at any step: <a href="mailto:membership@margo.org">membership@margo.org</a>. Timings depend mostly on your organisation's internal review.
        </p>
      </div>
    </section>
  );
}
