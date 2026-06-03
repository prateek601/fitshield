import styles from './OwnerMenuPanel.module.css'

export default function RemoveConfirmDialog({
  dishName,
  removing,
  onConfirm,
  onCancel,
}) {
  return (
    <div className={styles.overlay} role="presentation">
      <div
        className={styles.confirmDialog}
        role="alertdialog"
        aria-labelledby="remove-title"
      >
        <h2 id="remove-title" className={styles.dialogTitle}>
          Remove dish?
        </h2>
        <p className={styles.dialogDesc}>
          Remove <strong>{dishName || 'this dish'}</strong> from your menu?
        </p>
        <div className={styles.dialogActions}>
          <button
            type="button"
            className={styles.btnGhost}
            onClick={onCancel}
            disabled={removing}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.btnDanger}
            onClick={onConfirm}
            disabled={removing}
          >
            {removing ? 'Removing…' : 'Remove'}
          </button>
        </div>
      </div>
    </div>
  )
}
