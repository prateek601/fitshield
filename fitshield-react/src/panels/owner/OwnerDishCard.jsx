import { useEffect, useState } from 'react'
import styles from './OwnerMenuPanel.module.css'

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

export default function OwnerDishCard({
  dish,
  isReviewed,
  isExpanded,
  isEditing,
  isSaving,
  isSubmitted,
  onOpen,
  onEdit,
  onCancelEdit,
  onSave,
  onRemove,
}) {
  const [draft, setDraft] = useState(dish)

  useEffect(() => {
    if (isEditing) setDraft(dish)
  }, [isEditing, dish])

  const updateField = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }))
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
      tags: parseList(
        typeof draft.tags === 'string' ? draft.tags : listToString(draft.tags),
      ),
    })
  }

  const ingredientsStr = listToString(dish.ingredients)
  const tagsStr = listToString(dish.tags)

  return (
    <article
      className={`${styles.dishCard} ${!isReviewed ? styles.dishUnreviewed : ''} ${isReviewed ? styles.dishReviewed : ''} ${isExpanded ? styles.dishExpanded : ''}`}
    >
      <button
        type="button"
        className={styles.dishSummary}
        onClick={onOpen}
        aria-expanded={isExpanded}
        disabled={isSubmitted}
      >
        <div className={styles.dishSummaryLeft}>
          {isReviewed && (
            <span className={styles.reviewedCheck} aria-label="Reviewed">
              ✓
            </span>
          )}
          <h3 className={styles.dishTitle}>{dish.name || 'Untitled dish'}</h3>
          {dish.edited_by_owner && (
            <span className={styles.modifiedBadge}>Modified</span>
          )}
        </div>
        <span className={styles.dishPrice}>₹{dish.price}</span>
      </button>

      {isExpanded && (
        <div className={styles.dishBody}>
          {isEditing ? (
            <>
              <label className={styles.field}>
                <span>Name</span>
                <input
                  value={draft.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  disabled={isSaving}
                />
              </label>
              <label className={styles.field}>
                <span>Ingredients</span>
                <input
                  value={
                    typeof draft.ingredients === 'string'
                      ? draft.ingredients
                      : listToString(draft.ingredients)
                  }
                  onChange={(e) => updateField('ingredients', e.target.value)}
                  placeholder="comma-separated"
                  disabled={isSaving}
                />
              </label>
              <div className={styles.fieldRow}>
                <label className={styles.field}>
                  <span>Price (₹)</span>
                  <input
                    type="number"
                    min={0}
                    value={draft.price}
                    onChange={(e) => updateField('price', e.target.value)}
                    disabled={isSaving}
                  />
                </label>
                <label className={styles.field}>
                  <span>Qty</span>
                  <input
                    type="number"
                    min={1}
                    value={draft.qty}
                    onChange={(e) => updateField('qty', e.target.value)}
                    disabled={isSaving}
                  />
                </label>
              </div>
              <label className={styles.field}>
                <span>Description</span>
                <textarea
                  value={draft.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  rows={2}
                  disabled={isSaving}
                />
              </label>
              <label className={styles.field}>
                <span>Tags</span>
                <input
                  value={
                    typeof draft.tags === 'string'
                      ? draft.tags
                      : listToString(draft.tags)
                  }
                  onChange={(e) => updateField('tags', e.target.value)}
                  placeholder="comma-separated"
                  disabled={isSaving}
                />
              </label>
              <div className={styles.nutritionReadonly}>
                <span className={styles.nutritionLabel}>Nutrition (FitShield-managed)</span>
                <div className={styles.nutritionRow}>
                  <span>{dish.nutrition.calories} cal</span>
                  <span>{dish.nutrition.protein_g}g protein</span>
                  <span>{dish.nutrition.carbs_g}g carbs</span>
                  <span>{dish.nutrition.fat_g}g fat</span>
                </div>
              </div>
              <div className={styles.cardActions}>
                <button
                  type="button"
                  className={styles.btnGhost}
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
                      <span className={styles.spinner} aria-hidden="true" />
                      Saving…
                    </>
                  ) : (
                    'Save'
                  )}
                </button>
              </div>
            </>
          ) : (
            <>
              <p className={styles.detailLine}>
                <strong>Ingredients:</strong> {ingredientsStr || '—'}
              </p>
              <p className={styles.detailLine}>
                <strong>Qty:</strong> {dish.qty} · <strong>Price:</strong> ₹
                {dish.price}
              </p>
              <p className={styles.detailLine}>{dish.description || '—'}</p>
              <div className={styles.tagRow}>
                {dish.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className={styles.nutritionReadonly}>
                <span className={styles.nutritionLabel}>Nutrition (FitShield-managed)</span>
                <div className={styles.nutritionRow}>
                  <span>{dish.nutrition.calories} cal</span>
                  <span>{dish.nutrition.protein_g}g protein</span>
                  <span>{dish.nutrition.carbs_g}g carbs</span>
                  <span>{dish.nutrition.fat_g}g fat</span>
                </div>
              </div>
              {!isSubmitted && (
                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.btnGhost}
                    onClick={onEdit}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className={styles.btnDanger}
                    onClick={onRemove}
                  >
                    Remove
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </article>
  )
}
