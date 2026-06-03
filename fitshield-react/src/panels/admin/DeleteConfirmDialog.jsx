import styles from './AdminReviewPanel.module.css'

export default function DeleteConfirmDialog({ dishName, deleting, onConfirm, onCancel }) {
  return (
    <div className={styles.overlay} role="presentation">
      <div
        className={styles.deleteDialog}
        role="alertdialog"
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-desc"
      >
        <h2 id="delete-dialog-title" className={styles.sendDialogTitle}>
          Delete dish?
        </h2>
        <p id="delete-dialog-desc" className={styles.sendDialogDesc}>
          Remove <strong>{dishName || 'this dish'}</strong> from the AI-generated
          list? This action cannot be undone.
        </p>
        <div className={styles.sendDialogActions}>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.btnDanger}
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
