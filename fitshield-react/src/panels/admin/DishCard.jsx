import { useEffect, useState } from 'react'
import ConfidenceBadge from './ConfidenceBadge'
import styles from './AdminReviewPanel.module.css'

function listToString(arr) {
  return Array.isArray(arr) ? arr.join(', ') : ''
}

function parseList(value) {
  return value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function parseNumber(value, fallback = 0) {
  const n = Number(value)
  return Number.isFinite(n) ? n : fallback
}

export default function DishCard({
  dish,
  isEditing,
  isSaving,
  isSent,
  onEdit,
  onCancelEdit,
  onSave,
  onDelete,
}) {
  const [draft, setDraft] = useState(dish)

  useEffect(() => {
    if (isEditing) setDraft(dish)
  }, [isEditing, dish])

  const updateField = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }))
  }

  const updateNutrition = (field, value) => {
    setDraft((prev) => ({
      ...prev,
      nutrition: { ...prev.nutrition, [field]: parseNumber(value) },
    }))
  }

  const handleSave = () => {
    onSave({
      name: draft.name.trim(),
      ingredients: parseList(
        typeof draft.ingredients === 'string'
          ? draft.ingredients
          : listToString(draft.ingredients),
      ),
      price: parseNumber(draft.price),
      qty: parseNumber(draft.qty, 1),
      description: draft.description.trim(),
      nutrition: { ...draft.nutrition },
      tags: parseList(
        typeof draft.tags === 'string' ? draft.tags : listToString(draft.tags),
      ),
      ocr_confidence: Math.min(
        1,
        Math.max(0, parseNumber(draft.ocr_confidence, dish.ocr_confidence)),
      ),
    })
  }

  const ingredientsDisplay = isEditing
    ? listToString(
        typeof draft.ingredients === 'string'
          ? parseList(draft.ingredients)
          : draft.ingredients,
      )
    : listToString(dish.ingredients)

  const tagsDisplay = isEditing
    ? listToString(
        typeof draft.tags === 'string' ? parseList(draft.tags) : draft.tags,
      )
    : listToString(dish.tags)

  return (
    <article
      className={`${styles.dishCard} ${isEditing ? styles.dishCardEditing : ''}`}
      aria-labelledby={`dish-${dish.dish_id}-name`}
    >
      <div className={styles.dishCardHeader}>
        {isEditing ? (
          <input
            id={`dish-${dish.dish_id}-name`}
            className={styles.dishInputTitle}
            value={draft.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Dish name"
            disabled={isSaving}
          />
        ) : (
          <h3 id={`dish-${dish.dish_id}-name`} className={styles.dishName}>
            {dish.name || 'Untitled dish'}
          </h3>
        )}
        <div className={styles.dishBadges}>
          {(dish.edited_by_admin || isEditing) && (
            <span className={styles.editedBadge}>Edited</span>
          )}
          <ConfidenceBadge score={isEditing ? draft.ocr_confidence : dish.ocr_confidence} />
        </div>
      </div>

      <div className={styles.dishField}>
        <span className={styles.fieldLabel}>Ingredients</span>
        {isEditing ? (
          <input
            className={styles.dishInput}
            value={ingredientsDisplay}
            onChange={(e) => updateField('ingredients', e.target.value)}
            placeholder="comma-separated"
            disabled={isSaving}
          />
        ) : (
          <p className={styles.fieldValue}>{ingredientsDisplay || '—'}</p>
        )}
      </div>

      <div className={styles.dishField}>
        <span className={styles.fieldLabel}>Description</span>
        {isEditing ? (
          <textarea
            className={styles.dishTextarea}
            value={draft.description}
            onChange={(e) => updateField('description', e.target.value)}
            rows={2}
            disabled={isSaving}
          />
        ) : (
          <p className={styles.fieldValue}>{dish.description || '—'}</p>
        )}
      </div>

      <div className={styles.nutritionRow} aria-label="Nutrition per serving">
        {[
          ['Cal', 'calories', dish.nutrition.calories],
          ['Protein', 'protein_g', dish.nutrition.protein_g],
          ['Carbs', 'carbs_g', dish.nutrition.carbs_g],
          ['Fat', 'fat_g', dish.nutrition.fat_g],
        ].map(([label, key, displayVal]) => (
          <div key={key} className={styles.nutritionCell}>
            <span className={styles.nutritionLabel}>{label}</span>
            {isEditing ? (
              <input
                type="number"
                className={styles.nutritionInput}
                value={draft.nutrition[key]}
                onChange={(e) => updateNutrition(key, e.target.value)}
                min={0}
                disabled={isSaving}
              />
            ) : (
              <span className={styles.nutritionValue}>
                {key === 'calories' ? displayVal : `${displayVal}g`}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className={styles.dishMetaRow}>
        <div className={styles.dishField}>
          <span className={styles.fieldLabel}>Tags</span>
          {isEditing ? (
            <input
              className={styles.dishInput}
              value={tagsDisplay}
              onChange={(e) => updateField('tags', e.target.value)}
              placeholder="comma-separated"
              disabled={isSaving}
            />
          ) : (
            <div className={styles.tagList}>
              {dish.tags.length > 0 ? (
                dish.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))
              ) : (
                <span className={styles.fieldValue}>—</span>
              )}
            </div>
          )}
        </div>
        {isEditing && (
          <div className={styles.dishField}>
            <span className={styles.fieldLabel}>OCR confidence</span>
            <input
              type="number"
              className={styles.dishInput}
              min={0}
              max={1}
              step={0.01}
              value={draft.ocr_confidence}
              onChange={(e) =>
                updateField('ocr_confidence', parseNumber(e.target.value, 0))
              }
              disabled={isSaving}
            />
          </div>
        )}
      </div>

      {!isSent && (
        <div className={styles.dishActions}>
          {isEditing ? (
            <>
              <button
                type="button"
                className={styles.btnSecondary}
                onClick={onCancelEdit}
                disabled={isSaving}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.btnPrimary}
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? (
                  <>
                    <span className={styles.spinnerDark} aria-hidden="true" />
                    Saving…
                  </>
                ) : (
                  'Save dish'
                )}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={styles.btnSecondary}
                onClick={onEdit}
              >
                Edit
              </button>
              <button
                type="button"
                className={styles.btnDanger}
                onClick={onDelete}
              >
                Delete
              </button>
            </>
          )}
        </div>
      )}
    </article>
  )
}
