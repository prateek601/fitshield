import styles from './OwnerMenuPanel.module.css'

export default function ReviewProgress({ reviewed, total }) {
  const pct = total > 0 ? Math.round((reviewed / total) * 100) : 0

  return (
    <div className={styles.progressBlock} aria-live="polite">
      <div className={styles.progressHeader}>
        <span className={styles.progressText}>
          {reviewed} of {total} dishes reviewed
        </span>
        <span className={styles.progressPct}>{pct}%</span>
      </div>
      <div
        className={styles.progressTrack}
        role="progressbar"
        aria-valuenow={reviewed}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label={`${reviewed} of ${total} dishes reviewed`}
      >
        <div
          className={styles.progressFill}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
