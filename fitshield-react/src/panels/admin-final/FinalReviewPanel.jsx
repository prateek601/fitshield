import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  approveFinalMenu,
  fetchFinalReview,
  pushToProduction,
  rejectFinalMenu,
} from '../../api/mockFinalReview'
import ApproveDialog from './ApproveDialog'
import DishDiffRow from './DishDiffRow'
import FinalSkeleton from './FinalSkeleton'
import FinalStatusBar from './FinalStatusBar'
import LiveSuccessScreen from './LiveSuccessScreen'
import PushDialog from './PushDialog'
import RejectDialog from './RejectDialog'
import styles from './FinalReviewPanel.module.css'

export default function FinalReviewPanel() {
  const { jobId } = useParams()
  const [review, setReview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [approveOpen, setApproveOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [pushOpen, setPushOpen] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)
  const [pushing, setPushing] = useState(false)

  const loadReview = useCallback(
    async ({ silent } = {}) => {
      if (!silent) setLoading(true)
      setLoadError(null)
      try {
        const data = await fetchFinalReview(jobId)
        setReview(data)
      } catch {
        setLoadError('Could not load final review. Check the job ID.')
      } finally {
        if (!silent) setLoading(false)
      }
    },
    [jobId],
  )

  useEffect(() => {
    loadReview()
  }, [loadReview])

  const handleApprove = async () => {
    setActionLoading(true)
    try {
      await approveFinalMenu(jobId)
      setApproveOpen(false)
      await loadReview()
    } catch {
      setLoadError('Approval failed.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleReject = async (reason) => {
    setActionLoading(true)
    try {
      await rejectFinalMenu(jobId, reason)
      setRejectOpen(false)
      await loadReview()
    } catch {
      setLoadError('Rejection failed.')
    } finally {
      setActionLoading(false)
    }
  }

  const handlePush = async () => {
    setPushOpen(false)
    setPushing(true)
    try {
      await pushToProduction(jobId)
      await loadReview({ silent: true })
    } catch {
      setLoadError('Push to production failed.')
    } finally {
      setPushing(false)
    }
  }

  if (loading) return <FinalSkeleton />

  if (pushing) {
    return (
      <div className={styles.page}>
        <div className={styles.pushingScreen} role="status" aria-live="polite">
          <span className={styles.pushSpinner} aria-hidden="true" />
          <p>Pushing menu to production…</p>
        </div>
      </div>
    )
  }

  if (!review && loadError) {
    return (
      <div className={styles.page}>
        <p className={styles.error} role="alert">
          {loadError}
        </p>
      </div>
    )
  }

  if (!review) return null

  if (review.final_status === 'live') {
    return (
      <div className={styles.page}>
        <LiveSuccessScreen
          restaurantName={review.restaurant.name}
          liveAt={review.live_at}
          ownerNotified={review.owner_notified}
        />
      </div>
    )
  }

  const isApproved = review.final_status === 'approved'
  const isRejected = review.final_status === 'rejected'
  const canAct = review.final_status === 'pending_final_review'

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <p className={styles.eyebrow}>FitShield Admin · Final check</p>
        <h1 className={styles.pageTitle}>Production review</h1>
      </div>

      <FinalStatusBar review={review} />

      {loadError && (
        <p className={styles.errorBanner} role="alert">
          {loadError}
        </p>
      )}

      <div className={styles.diffLegend}>
        <span className={styles.legendSwatch} aria-hidden="true" />
        <span>Amber = changed from previous column</span>
      </div>

      <div className={styles.diffColumnHeaders} aria-hidden="true">
        <span>Original (OCR)</span>
        <span>Fitshield edit</span>
        <span>Owner edit</span>
      </div>

      <div className={styles.diffList}>
        {review.dishes.map((dishDiff, index) => (
          <DishDiffRow key={dishDiff.dish_id} dishDiff={dishDiff} index={index} />
        ))}
      </div>

      <footer className={styles.actions}>
        {canAct && (
          <>
            <button
              type="button"
              className={styles.btnReject}
              onClick={() => setRejectOpen(true)}
            >
              Reject
            </button>
            <button
              type="button"
              className={styles.btnApprove}
              onClick={() => setApproveOpen(true)}
            >
              Approve
            </button>
          </>
        )}
        {isApproved && (
          <button
            type="button"
            className={styles.btnPush}
            onClick={() => setPushOpen(true)}
          >
            Push to production
          </button>
        )}
        {isRejected && (
          <p className={styles.rejectedMsg}>
            Menu sent back to owner. Awaiting revised submission.
          </p>
        )}
      </footer>

      {approveOpen && (
        <ApproveDialog
          dishCount={review.dishes.length}
          onConfirm={handleApprove}
          onCancel={() => !actionLoading && setApproveOpen(false)}
          loading={actionLoading}
        />
      )}

      {rejectOpen && (
        <RejectDialog
          restaurantName={review.restaurant.name}
          onConfirm={handleReject}
          onCancel={() => !actionLoading && setRejectOpen(false)}
          loading={actionLoading}
        />
      )}

      {pushOpen && (
        <PushDialog
          restaurantName={review.restaurant.name}
          onConfirm={handlePush}
          onCancel={() => setPushOpen(false)}
          loading={false}
        />
      )}
    </div>
  )
}
