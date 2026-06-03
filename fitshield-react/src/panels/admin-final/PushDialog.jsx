import styles from './FinalReviewPanel.module.css'

export default function PushDialog({ restaurantName, onConfirm, onCancel, loading }) {
  return (
    <div className={styles.overlay} role="presentation">
      <div
        className={styles.dialog}
        role="alertdialog"
        aria-labelledby="push-title"
      >
        <h2 id="push-title" className={styles.dialogTitle}>
          Push to production?
        </h2>
        <p className={styles.dialogDesc}>
          This will make the menu for <strong>{restaurantName}</strong> live.
          Cannot be undone.
        </p>
        <div className={styles.dialogActions}>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.btnPush}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Pushing…' : 'Push to production'}
          </button>
        </div>
      </div>
    </div>
  )
}
