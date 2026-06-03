import {
  formatConfidence,
  getConfidenceLevel,
} from '../../data/jobReviewContract'
import styles from './AdminReviewPanel.module.css'

export default function ConfidenceBadge({ score }) {
  const level = getConfidenceLevel(score)
  return (
    <span
      className={`${styles.confidenceBadge} ${styles[`confidence_${level}`]}`}
      title={`OCR confidence: ${formatConfidence(score)}`}
    >
      OCR {formatConfidence(score)}
    </span>
  )
}
