import { useState } from 'react'
import styles from './FinalReviewPanel.module.css'

const CONFIRM_WORD = 'APPROVE'

export default function ApproveDialog({ dishCount, onConfirm, onCancel, loading }) {
  const [input, setInput] = useState('')
  const canConfirm = input.trim() === CONFIRM_WORD && !loading

  return (
    <div className={styles.overlay} role="presentation">
      <div
        className={styles.dialog}
        role="alertdialog"
        aria-labelledby="approve-title"
      >
        <h2 id="approve-title" className={styles.dialogTitle}>
          Approve entire menu?
        </h2>
        <p className={styles.dialogDesc}>
          This approves all {dishCount} dishes for production push. Type{' '}
          <strong>{CONFIRM_WORD}</strong> below to confirm.
        </p>
        <label className={styles.dialogField}>
          <span>Type {CONFIRM_WORD} to enable approval</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={CONFIRM_WORD}
            autoComplete="off"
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
            className={styles.btnApprove}
            onClick={onConfirm}
            disabled={!canConfirm}
          >
            {loading ? 'Approving…' : 'Approve menu'}
          </button>
        </div>
      </div>
    </div>
  )
}
