import styles from './AdminReviewPanel.module.css'

export default function SendOwnerDialog({
  restaurantName,
  ownerName,
  dishCount,
  sending,
  onConfirm,
  onCancel,
}) {
  return (
    <div className={styles.overlay} role="presentation">
      <div
        className={styles.sendDialog}
        role="alertdialog"
        aria-labelledby="send-dialog-title"
        aria-describedby="send-dialog-desc"
      >
        <h2 id="send-dialog-title" className={styles.sendDialogTitle}>
          Send menu to owner?
        </h2>
        <p id="send-dialog-desc" className={styles.sendDialogDesc}>
          You are about to notify <strong>{ownerName}</strong> at{' '}
          <strong>{restaurantName}</strong> that their menu ({dishCount} dishes)
          is ready for review. This cannot be undone from this screen.
        </p>
        <div className={styles.sendDialogActions}>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={onCancel}
            disabled={sending}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={onConfirm}
            disabled={sending}
          >
            {sending ? (
              <>
                <span className={styles.spinner} aria-hidden="true" />
                Sending…
              </>
            ) : (
              'Confirm & send'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
