import styles from './AdminReviewPanel.module.css'

export default function OcrPanel({ ocrRawText, menuImageUrl }) {
  return (
    <aside className={styles.ocrPanel} aria-labelledby="ocr-heading">
      <h2 id="ocr-heading" className={styles.panelHeading}>
        Original menu (OCR)
      </h2>
      {menuImageUrl ? (
        <img
          src={menuImageUrl}
          alt="Original menu scan"
          className={styles.menuImage}
        />
      ) : null}
      <pre className={styles.ocrText}>{ocrRawText}</pre>
    </aside>
  )
}
