import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  addOwnerDish,
  fetchOwnerMenu,
  patchOwnerDish,
  removeOwnerDish,
  submitOwnerMenu,
} from '../../api/mockOwnerMenu'
import { computeChangeSummary } from './computeChangeSummary'
import OwnerDishCard from './OwnerDishCard'
import RemoveConfirmDialog from './RemoveConfirmDialog'
import ReviewProgress from './ReviewProgress'
import SubmitConfirmDialog from './SubmitConfirmDialog'
import styles from './OwnerMenuPanel.module.css'

export default function OwnerMenuPanel() {
  const [menu, setMenu] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [reviewedIds, setReviewedIds] = useState(() => new Set())
  const [expandedId, setExpandedId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [savingId, setSavingId] = useState(null)
  const [addingDish, setAddingDish] = useState(false)
  const [removeTarget, setRemoveTarget] = useState(null)
  const [removing, setRemoving] = useState(false)
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const originalSnapshot = useRef(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setLoadError(null)
      try {
        const data = await fetchOwnerMenu()
        if (!cancelled) {
          setMenu(data)
          originalSnapshot.current = JSON.parse(JSON.stringify(data.dishes))
          if (data.owner_status === 'submitted_final') {
            setReviewedIds(new Set(data.dishes.map((d) => d.dish_id)))
          }
        }
      } catch {
        if (!cancelled) {
          setLoadError('Could not load your menu. Please refresh.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const isSubmitted = menu?.owner_status === 'submitted_final'
  const dishes = menu?.dishes ?? []
  const reviewedCount = reviewedIds.size
  const allReviewed =
    dishes.length > 0 && dishes.every((d) => reviewedIds.has(d.dish_id))

  const changeSummary = useMemo(() => {
    if (!originalSnapshot.current || !menu) return []
    return computeChangeSummary(originalSnapshot.current, menu.dishes)
  }, [menu, confirmSubmitOpen])

  const markReviewed = useCallback((dishId) => {
    setReviewedIds((prev) => new Set(prev).add(dishId))
  }, [])

  const handleOpenDish = useCallback(
    (dishId) => {
      markReviewed(dishId)
      setExpandedId((prev) => (prev === dishId ? null : dishId))
      setEditingId(null)
    },
    [markReviewed],
  )

  const handleEdit = useCallback((dishId) => {
    setEditingId(dishId)
  }, [])

  const handleCancelEdit = useCallback(() => {
    setEditingId(null)
  }, [])

  const handleSave = useCallback(
    async (dishId, updates) => {
      setSavingId(dishId)
      try {
        const updated = await patchOwnerDish(dishId, updates)
        setMenu((prev) => ({
          ...prev,
          dishes: prev.dishes.map((d) =>
            d.dish_id === dishId ? updated : d,
          ),
        }))
        setEditingId(null)
        markReviewed(dishId)
      } catch {
        setLoadError('Failed to save changes.')
      } finally {
        setSavingId(null)
      }
    },
    [markReviewed],
  )

  const handleAddDish = useCallback(async () => {
    setAddingDish(true)
    try {
      const created = await addOwnerDish({ name: 'New dish', price: 0, tags: [] })
      setMenu((prev) => ({
        ...prev,
        dishes: [...prev.dishes, created],
      }))
      markReviewed(created.dish_id)
      setExpandedId(created.dish_id)
      setEditingId(created.dish_id)
    } catch {
      setLoadError('Failed to add dish.')
    } finally {
      setAddingDish(false)
    }
  }, [markReviewed])

  const handleRemoveConfirm = useCallback(async () => {
    if (!removeTarget) return
    setRemoving(true)
    try {
      await removeOwnerDish(removeTarget.dish_id)
      setMenu((prev) => ({
        ...prev,
        dishes: prev.dishes.filter((d) => d.dish_id !== removeTarget.dish_id),
      }))
      setReviewedIds((prev) => {
        const next = new Set(prev)
        next.delete(removeTarget.dish_id)
        return next
      })
      if (expandedId === removeTarget.dish_id) setExpandedId(null)
      if (editingId === removeTarget.dish_id) setEditingId(null)
      setRemoveTarget(null)
    } catch {
      setLoadError('Failed to remove dish.')
    } finally {
      setRemoving(false)
    }
  }, [removeTarget, expandedId, editingId])

  const handleSubmitConfirm = useCallback(async () => {
    setConfirmSubmitOpen(false)
    setSubmitting(true)
    try {
      const updated = await submitOwnerMenu()
      setMenu(updated)
      setSubmitting(false)
    } catch {
      setLoadError('Submission failed. Please try again.')
      setSubmitting(false)
    }
  }, [])

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loaderFull} role="status" aria-live="polite">
          <span className={styles.spinnerLg} aria-hidden="true" />
          Loading your menu…
        </div>
      </div>
    )
  }

  if (submitting) {
    return (
      <div className={styles.page}>
        <div className={styles.loaderFull} role="status" aria-live="polite">
          <span className={styles.spinnerLg} aria-hidden="true" />
          Submitting your menu…
        </div>
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className={styles.page}>
        <div className={styles.successScreen} role="status">
          <span className={styles.successIcon} aria-hidden="true">
            ✓
          </span>
          <h1 className={styles.successTitle}>Menu submitted</h1>
          <p className={styles.successMessage}>
            Your menu is with our team for final check
          </p>
          <p className={styles.successSub}>
            We&apos;ll notify you at {menu.restaurant.name} when the review is
            complete.
          </p>
        </div>
      </div>
    )
  }

  if (loadError && !menu) {
    return (
      <div className={styles.page}>
        <p className={styles.error} role="alert">
          {loadError}
        </p>
      </div>
    )
  }

  if (!menu) return null

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>FitShield</p>
        <h1 className={styles.title}>{menu.restaurant.name}</h1>
        <p className={styles.subtitle}>
          Review each dish prepared by our team, then submit for final review.
        </p>
      </header>

      <ReviewProgress reviewed={reviewedCount} total={dishes.length} />

      {loadError && (
        <p className={styles.errorBanner} role="alert">
          {loadError}
        </p>
      )}

      {!allReviewed && (
        <p className={styles.hint}>
          Open every dish card to enable submission.
        </p>
      )}

      <div className={styles.listHeader}>
        <h2 className={styles.listTitle}>Your menu</h2>
        <button
          type="button"
          className={styles.btnGhost}
          onClick={handleAddDish}
          disabled={addingDish}
        >
          {addingDish ? 'Adding…' : '+ Add dish'}
        </button>
      </div>

      <ul className={styles.dishList}>
        {dishes.map((dish) => (
          <li key={dish.dish_id}>
            <OwnerDishCard
              dish={dish}
              isReviewed={reviewedIds.has(dish.dish_id)}
              isExpanded={expandedId === dish.dish_id}
              isEditing={editingId === dish.dish_id}
              isSaving={savingId === dish.dish_id}
              isSubmitted={false}
              onOpen={() => handleOpenDish(dish.dish_id)}
              onEdit={() => handleEdit(dish.dish_id)}
              onCancelEdit={handleCancelEdit}
              onSave={(updates) => handleSave(dish.dish_id, updates)}
              onRemove={() => setRemoveTarget(dish)}
            />
          </li>
        ))}
      </ul>

      <footer className={styles.footer}>
        <button
          type="button"
          className={styles.btnSubmit}
          disabled={!allReviewed}
          onClick={() => setConfirmSubmitOpen(true)}
          title={
            allReviewed
              ? undefined
              : 'Open every dish at least once to submit'
          }
        >
          Submit for final review
        </button>
      </footer>

      {removeTarget && (
        <RemoveConfirmDialog
          dishName={removeTarget.name}
          removing={removing}
          onConfirm={handleRemoveConfirm}
          onCancel={() => !removing && setRemoveTarget(null)}
        />
      )}

      {confirmSubmitOpen && (
        <SubmitConfirmDialog
          changes={changeSummary}
          dishCount={dishes.length}
          onConfirm={handleSubmitConfirm}
          onCancel={() => setConfirmSubmitOpen(false)}
        />
      )}
    </div>
  )
}
