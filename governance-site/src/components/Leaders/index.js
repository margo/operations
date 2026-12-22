import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// Margo leadership. Edit the entries here; the Governance overview and the
// Steering Committee page both use this list.
export const LEADERS = [
  {
    name: 'Bart Nieuwborg',
    role: 'Margo Chair',
    company: 'Rockwell Automation',
    title: 'Senior Program Manager, Open Architecture Management',
    photo: 'img/leaders/bart-nieuwborg.jpg',
    summary:
      'Customer-centric programme manager focused on solving customer pain points through industry-wide collaboration and partnerships.',
    experience:
      'More than 20 years in industrial automation and control, with a focus on business and product management for software solutions.',
    location: 'Greater Lyon area, France',
    email: 'bnieuwborg@rockwellautomation.com',
    linkedin: '',
  },
  {
    name: 'Armand Craig',
    role: 'Technical Working Group Chair',
    company: 'Rockwell Automation',
    title: 'Senior System Architect, Open Architecture Management',
    photo: 'img/leaders/armand-craig.jpg',
    summary:
      'System architect experienced in automation system design, delivery and management, currently focused on bringing cloud and edge technologies into industrial automation to enable advanced software solutions.',
    experience:
      '12 years in industrial automation and control, with a focus on system-based solutions for "IT for OT".',
    location: 'Cleveland, Ohio, USA',
    email: 'ajcraig@rockwellautomation.com',
    linkedin: 'https://www.linkedin.com/in/armand-craig-b326815b/',
  },
];

function Card({p}) {
  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <img className={styles.photo} src={useBaseUrl(p.photo)} alt={`${p.name}, ${p.role}`} loading="lazy" />
        <div>
          <span className={styles.role}>{p.role}</span>
          <h3 className={styles.name}>{p.name}</h3>
          <p className={styles.meta}>{p.title}</p>
          <p className={styles.company}>{p.company}</p>
        </div>
      </div>
      <p className={styles.summary}>{p.summary}</p>
      <dl className={styles.facts}>
        <dt>Experience</dt><dd>{p.experience}</dd>
        <dt>Location</dt><dd>{p.location}</dd>
      </dl>
      <div className={styles.links}>
        {p.linkedin && <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className={styles.btn}>LinkedIn</a>}
        {p.email && <a href={`mailto:${p.email}`} className={styles.btn}>Email</a>}
      </div>
    </article>
  );
}

export default function Leaders() {
  return (
    <div className={styles.grid}>
      {LEADERS.map((p) => <Card key={p.name} p={p} />)}
    </div>
  );
}
