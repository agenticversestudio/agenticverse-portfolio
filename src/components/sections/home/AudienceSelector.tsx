'use client';

import styles from './AudienceSelector.module.css';

interface AudienceSelectorProps {
  activeGoal: string | null;
  setActiveGoal: (goal: string | null) => void;
}

export const goals = [
  { id: 'leads', label: 'Get more leads', desc: 'Capture & qualify customer inquiries' },
  { id: 'time', label: 'Save time', desc: 'Automate repetitive operations' },
  { id: 'ai', label: 'Use AI', desc: 'Deploy intelligent custom workers' },
  { id: 'software', label: 'Build software', desc: 'Create apps & business portals' },
  { id: 'grow', label: 'Grow online', desc: 'Search engine & AI presence' },
];

export default function AudienceSelector({ activeGoal, setActiveGoal }: AudienceSelectorProps) {
  return (
    <section className={styles.selectorSection}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Goal Selector</span>
          <h2 className={styles.title}>What can we help you with?</h2>
          <p className={styles.subtext}>
            Select what you are trying to improve. Relevant capabilities will highlight below.
          </p>
        </div>

        <div className={styles.chips}>
          {goals.map(goal => (
            <button
              key={goal.id}
              className={`${styles.chip} ${activeGoal === goal.id ? styles.active : ''}`}
              onClick={() => setActiveGoal(activeGoal === goal.id ? null : goal.id)}
            >
              <span className={styles.dot} />
              <span className={styles.label}>{goal.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
