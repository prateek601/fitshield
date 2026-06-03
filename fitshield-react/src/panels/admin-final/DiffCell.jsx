import { DIFF_FIELDS, getHighlightForColumn } from '../../utils/dishDiff'
import styles from './FinalReviewPanel.module.css'

function formatValue(version, field) {
  if (!version) return '—'
  const val = version[field]
  if (field === 'ingredients' || field === 'tags') {
    const arr = Array.isArray(val) ? val : []
    return arr.length ? arr.join(', ') : '—'
  }
  if (field === 'price') return `₹${val ?? 0}`
  if (field === 'qty') return String(val ?? 1)
  return val || '—'
}

export default function DiffCell({
  column,
  label,
  version,
  original,
  fitshield,
  owner,
}) {
  return (
    <div className={styles.diffColumn}>
      <h4 className={styles.diffColumnTitle}>{label}</h4>
      <dl className={styles.diffFields}>
        {DIFF_FIELDS.map((field) => {
          const highlighted = getHighlightForColumn(
            column,
            field,
            original,
            fitshield,
            owner,
          )
          return (
            <div key={field} className={styles.diffField}>
              <dt>{field}</dt>
              <dd
                className={highlighted ? styles.diffHighlight : undefined}
              >
                {formatValue(version, field)}
              </dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
