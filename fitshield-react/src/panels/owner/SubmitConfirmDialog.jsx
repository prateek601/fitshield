import styles from './OwnerMenuPanel.module.css'

const FIELD_LABELS = {
  name: 'Name',
  ingredients: 'Ingredients',
  price: 'Price',
  qty: 'Quantity',
  description: 'Description',
  tags: 'Tags',
  all: 'New dish',
}

export default function SubmitConfirmDialog({
  changes,
  dishCount,
  onConfirm,
  onCancel,
}) {
  const hasChanges = changes.length > 0

  return (
    <div className={styles.overlay} role="presentation">
      <div
        className={styles.confirmDialog}
        role="alertdialog"
        aria-labelledby="submit-confirm-title"
        aria-describedby="submit-confirm-desc"
      >
        <h2 id="submit-confirm-title" className={styles.dialogTitle}>
          Submit for final review?
        </h2>
        <p id="submit-confirm-desc" className={styles.dialogDesc}>
          You are submitting {dishCount} dishes for FitShield&apos;s final check.
          Review the summary below before confirming.
        </p>

        <div className={styles.changeSummary}>
          <h3 className={styles.changeSummaryTitle}>Change summary</h3>
          {!hasChanges ? (
            <p className={styles.noChanges}>No modifications — menu as prepared by FitShield.</p>
          ) : (
            <ul className={styles.changeList}>
              {changes.map((item) => (
                <li key={`${item.type}-${item.dish_id}`}>
                  <span className={styles.changeType}>
                    {item.type === 'added' && 'Added'}
                    {item.type === 'modified' && 'Modified'}
                    {item.type === 'removed' && 'Removed'}
                  </span>
                  <span className={styles.changeName}>{item.name}</span>
                  {item.fields.length > 0 && item.type !== 'removed' && (
                    <span className={styles.changeFields}>
                      ({item.fields.map((f) => FIELD_LABELS[f] ?? f).join(', ')})
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.dialogActions}>
          <button type="button" className={styles.btnGhost} onClick={onCancel}>
            Go back
          </button>
          <button type="button" className={styles.btnPrimary} onClick={onConfirm}>
            Submit for final review
          </button>
        </div>
      </div>
    </div>
  )
}
