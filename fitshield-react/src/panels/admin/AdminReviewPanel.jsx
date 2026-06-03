import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  addDish,
  deleteDish,
  fetchJobReview,
  patchDish,
  sendToOwner,
} from '../../api/mockAdminReview'
import DeleteConfirmDialog from './DeleteConfirmDialog'
import DishList from './DishList'
import MenuStatusBar from './MenuStatusBar'
import OcrPanel from './OcrPanel'
import ReviewSkeleton from './ReviewSkeleton'
import SendOwnerDialog from './SendOwnerDialog'
import styles from './AdminReviewPanel.module.css'

export default function AdminReviewPanel() {
  const { jobId } = useParams()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [editingDishId, setEditingDishId] = useState(null)
  const [savingDishId, setSavingDishId] = useState(null)
  const [addingDish, setAddingDish] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [sendDialogOpen, setSendDialogOpen] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setLoadError(null)
      try {
        const data = await fetchJobReview(jobId)
        if (!cancelled) setJob(data)
      } catch {
        if (!cancelled) {
          setLoadError('Could not load menu review. Check the job ID and try again.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [jobId])

  const isSent = job?.status === 'sent_to_owner'

  const handleEdit = useCallback((dishId) => {
    setEditingDishId(dishId)
  }, [])

  const handleCancelEdit = useCallback(() => {
    setEditingDishId(null)
  }, [])

  const handleSave = useCallback(
    async (dishId, updates) => {
      setSavingDishId(dishId)
      try {
        const updated = await patchDish(jobId, dishId, updates)
        setJob((prev) => ({
          ...prev,
          dishes: prev.dishes.map((d) =>
            d.dish_id === dishId ? updated : d,
          ),
        }))
        setEditingDishId(null)
      } catch {
        setLoadError('Failed to save dish. Please try again.')
      } finally {
        setSavingDishId(null)
      }
    },
    [jobId],
  )

  const handleAddDish = useCallback(async () => {
    setAddingDish(true)
    try {
      const created = await addDish(jobId)
      setJob((prev) => ({
        ...prev,
        dishes: [...prev.dishes, created],
      }))
      setEditingDishId(created.dish_id)
    } catch {
      setLoadError('Failed to add dish.')
    } finally {
      setAddingDish(false)
    }
  }, [jobId])

  const handleDeleteConfirm = useCallback(async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteDish(jobId, deleteTarget.dish_id)
      setJob((prev) => ({
        ...prev,
        dishes: prev.dishes.filter((d) => d.dish_id !== deleteTarget.dish_id),
      }))
      if (editingDishId === deleteTarget.dish_id) setEditingDishId(null)
      setDeleteTarget(null)
    } catch {
      setLoadError('Failed to delete dish.')
    } finally {
      setDeleting(false)
    }
  }, [jobId, deleteTarget, editingDishId])

  const handleSendConfirm = useCallback(async () => {
    setSending(true)
    try {
      const updated = await sendToOwner(jobId)
      setJob(updated)
      setSendDialogOpen(false)
      setEditingDishId(null)
    } catch {
      setLoadError('Failed to send notification.')
    } finally {
      setSending(false)
    }
  }, [jobId])

  if (loading) return <ReviewSkeleton />

  if (loadError && !job) {
    return (
      <div className={styles.page}>
        <p className={styles.error} role="alert">
          {loadError}
        </p>
      </div>
    )
  }

  if (!job) return null

  return (
    <div className={styles.page}>
      <div className={styles.adminHeader}>
        <p className={styles.adminEyebrow}>FitShield Admin</p>
        <h1 className={styles.adminTitle}>Menu review</h1>
      </div>

      <MenuStatusBar job={job} />

      {loadError && (
        <p className={styles.errorBanner} role="alert">
          {loadError}
        </p>
      )}

      {isSent && (
        <div className={styles.sentBanner} role="status">
          Menu sent to {job.restaurant.owner} at {job.restaurant.name}. Owner
          has been notified.
        </div>
      )}

      <div className={styles.compare}>
        <OcrPanel
          ocrRawText={job.ocr_raw_text}
          menuImageUrl={job.menu_image_url}
        />
        <DishList
          dishes={job.dishes}
          editingDishId={editingDishId}
          savingDishId={savingDishId}
          isSent={isSent}
          onEdit={handleEdit}
          onCancelEdit={handleCancelEdit}
          onSave={handleSave}
          onDelete={setDeleteTarget}
          onAddDish={handleAddDish}
          addingDish={addingDish}
        />
      </div>

      {!isSent && (
        <footer className={styles.footer}>
          <button
            type="button"
            className={styles.btnSend}
            onClick={() => setSendDialogOpen(true)}
            disabled={sendDialogOpen || job.dishes.length === 0}
          >
            Send to owner
          </button>
        </footer>
      )}

      {deleteTarget && (
        <DeleteConfirmDialog
          dishName={deleteTarget.name}
          deleting={deleting}
          onConfirm={handleDeleteConfirm}
          onCancel={() => !deleting && setDeleteTarget(null)}
        />
      )}

      {sendDialogOpen && (
        <SendOwnerDialog
          restaurantName={job.restaurant.name}
          ownerName={job.restaurant.owner}
          dishCount={job.dishes.length}
          sending={sending}
          onConfirm={handleSendConfirm}
          onCancel={() => !sending && setSendDialogOpen(false)}
        />
      )}
    </div>
  )
}
