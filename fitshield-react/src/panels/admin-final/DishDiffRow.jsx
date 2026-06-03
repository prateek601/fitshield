import DiffCell from './DiffCell'
import styles from './FinalReviewPanel.module.css'

export default function DishDiffRow({ dishDiff, index }) {
  const { dish_id, original, fitshield, owner, nutrition } = dishDiff
  const title =
    owner?.name || fitshield?.name || original?.name || `Dish ${index + 1}`

  return (
    <article className={styles.dishDiff} aria-labelledby={`diff-${dish_id}`}>
      <h3 id={`diff-${dish_id}`} className={styles.dishDiffTitle}>
        {title}
      </h3>
      <div className={styles.diffGrid}>
        <DiffCell
          column="original"
          label="Original (OCR)"
          version={original}
          original={original}
          fitshield={fitshield}
          owner={owner}
        />
        <DiffCell
          column="fitshield"
          label="Fitshield edit"
          version={fitshield}
          original={original}
          fitshield={fitshield}
          owner={owner}
        />
        <DiffCell
          column="owner"
          label="Owner edit"
          version={owner}
          original={original}
          fitshield={fitshield}
          owner={owner}
        />
      </div>
      {nutrition && (
        <p className={styles.nutritionNote}>
          Nutrition (Fitshield): {nutrition.calories} cal · {nutrition.protein_g}g
          protein · {nutrition.carbs_g}g carbs · {nutrition.fat_g}g fat
        </p>
      )}
    </article>
  )
}
