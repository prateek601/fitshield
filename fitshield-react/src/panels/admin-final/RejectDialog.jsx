import { useState } from 'react'
import styles from './FinalReviewPanel.module.css'

export default function RejectDialog({
  restaurantName,
  onConfirm,
  onCancel,
  loading,
}) {
  const [reason, setReason] = useState('')
  const canConfirm = reason.trim().length >= 10 && !loading

  return (
    <div className={styles.overlay} role="presentation">
      <div
        className={styles.dialog}
        role="alertdialog"
        aria-labelledby="reject-title"
      >
        <h2 id="reject-title" className={styles.dialogTitle}>
          Reject and send back to owner?
        </h2>
        <p className={styles.dialogDesc}>
          {restaurantName} will receive your feedback and must revise their menu
          before resubmitting.
        </p>
        <label className={styles.dialogField}>
          <span>Rejection reason (required, min 10 characters)</span>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            placeholder="Explain what needs to be corrected…"
            disabled={loading}
          />
        </label>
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
            className={styles.btnReject}
            onClick={() => onConfirm(reason.trim())}
            disabled={!canConfirm}
          >
            {loading ? 'Sending…' : 'Reject & notify owner'}
          </button>
        </div>
      </div>
    </div>
  )
}
