import { JOB_STATUS_LABELS } from '../../data/jobReviewContract'
import styles from './AdminReviewPanel.module.css'

function formatSubmittedAt(iso) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(iso))
}

export default function MenuStatusBar({ job }) {
  const statusLabel =
    JOB_STATUS_LABELS[job.status] ?? job.status.replaceAll('_', ' ')

  return (
    <header className={styles.statusBar} aria-label="Job status">
      <div className={styles.statusBarMain}>
        <div>
          <span className={styles.statusLabel}>Job ID</span>
          <span className={styles.statusValue}>{job.job_id}</span>
        </div>
        <div>
          <span className={styles.statusLabel}>Restaurant</span>
          <span className={styles.statusValue}>{job.restaurant.name}</span>
        </div>
        <div>
          <span className={styles.statusLabel}>Submitted</span>
          <span className={styles.statusValue}>
            {formatSubmittedAt(job.submitted_at)}
          </span>
        </div>
      </div>
      <span
        className={`${styles.statusPill} ${job.status === 'sent_to_owner' ? styles.statusPillSent : ''}`}
      >
        {statusLabel}
      </span>
    </header>
  )
}
