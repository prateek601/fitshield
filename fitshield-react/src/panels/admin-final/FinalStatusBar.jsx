import styles from './FinalReviewPanel.module.css'

const STATUS_LABELS = {
  pending_final_review: 'Pending final review',
  approved: 'Approved',
  rejected: 'Rejected',
  live: 'Live',
}

function formatTime(iso) {
  if (!iso) return null
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(iso))
}

export default function FinalStatusBar({ review }) {
  const label = STATUS_LABELS[review.final_status] ?? review.final_status

  return (
    <header className={styles.statusBar}>
      <div className={styles.statusGrid}>
        <div>
          <span className={styles.statusKey}>Job ID</span>
          <span className={styles.statusVal}>{review.job_id}</span>
        </div>
        <div>
          <span className={styles.statusKey}>Restaurant</span>
          <span className={styles.statusVal}>{review.restaurant.name}</span>
        </div>
        <div>
          <span className={styles.statusKey}>Owner submitted</span>
          <span className={styles.statusVal}>
            {formatTime(review.submitted_at) ?? '—'}
          </span>
        </div>
        {review.live_at && (
          <div>
            <span className={styles.statusKey}>Went live</span>
            <span className={styles.statusVal}>{formatTime(review.live_at)}</span>
          </div>
        )}
      </div>
      <div className={styles.statusBadges}>
        <span
          className={`${styles.statusPill} ${styles[`pill_${review.final_status}`]}`}
        >
          {label}
        </span>
        {review.owner_notified && (
          <span className={styles.notifyBadge}>Owner notified</span>
        )}
      </div>
      {review.rejection_reason && (
        <p className={styles.rejectionNote}>
          Rejection reason: {review.rejection_reason}
        </p>
      )}
    </header>
  )
}
