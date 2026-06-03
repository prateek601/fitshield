import { useCallback, useEffect, useReducer, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { fetchOnboardingContext, uploadMenu } from '../../api/mockOnboarding'
import { PROCESSING_DURATION_SECONDS } from '../../utils/formatCountdown'
import MenuUpload from './MenuUpload'
import ProcessingScreen from './ProcessingScreen'
import styles from './OnboardingPanel.module.css'
import { validateMenuFile } from './validateMenuFile'
import {
  getInitialUploadState,
  uploadReducer,
  UPLOAD_STATUS,
  VIEW,
} from './uploadReducer'

function formatValidityDate(isoDate) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(isoDate))
}

export default function OnboardingPanel() {
  const [searchParams] = useSearchParams()
  const [context, setContext] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [uploadState, dispatch] = useReducer(
    uploadReducer,
    undefined,
    getInitialUploadState,
  )

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setLoadError(null)
      try {
        const data = await fetchOnboardingContext(searchParams)
        if (!cancelled) setContext(data)
      } catch {
        if (!cancelled) {
          setLoadError('Could not load onboarding details. Please refresh.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [searchParams])

  const handleFileSelect = useCallback((file) => {
    const error = validateMenuFile(file)
    dispatch({ type: 'SELECT_FILE', file: error ? null : file, error })
  }, [])

  const runUpload = useCallback(async (file) => {
    const target = file ?? uploadState.selectedFile
    if (!target) return

    dispatch({ type: 'UPLOAD_START' })
    try {
      const result = await uploadMenu(target)
      const endsAt =
        result.processingEndsAt ??
        Date.now() + PROCESSING_DURATION_SECONDS * 1000
      dispatch({ type: 'UPLOAD_SUCCESS', endsAt })
    } catch {
      dispatch({
        type: 'UPLOAD_FAIL',
        message: 'Upload failed. Please try again.',
      })
    }
  }, [uploadState.selectedFile])

  const handleUpload = useCallback(() => {
    if (uploadState.uploadStatus === UPLOAD_STATUS.SELECTED) {
      runUpload()
    }
  }, [uploadState.uploadStatus, runUpload])

  const handleRetry = useCallback(() => {
    const file = uploadState.selectedFile
    dispatch({ type: 'RETRY' })
    if (file) runUpload(file)
  }, [uploadState.selectedFile, runUpload])

  const handlePipelineReady = useCallback(() => {
    dispatch({ type: 'PIPELINE_READY' })
  }, [])

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingState} role="status" aria-live="polite">
          <span className={styles.spinner} aria-hidden="true" />
          Loading your account…
        </div>
      </div>
    )
  }

  if (loadError || !context) {
    return (
      <div className={styles.page}>
        <p className={styles.error} role="alert">
          {loadError ?? 'Something went wrong.'}
        </p>
      </div>
    )
  }

  const { restaurantName, ownerName, subscription } = context
  const isProcessing = uploadState.view === VIEW.PROCESSING

  return (
    <div className={styles.page}>
      <header className={styles.welcome}>
        <p className={styles.eyebrow}>Welcome to FitShield</p>
        <h1 className={styles.title}>{restaurantName}</h1>
        <p className={styles.subtitle}>
          {isProcessing
            ? `Hi ${ownerName}, sit tight while we get your menu ready.`
            : `Hi ${ownerName}, your subscription is active. Upload your menu to get started.`}
        </p>
      </header>

      {!isProcessing && (
        <article className={styles.planCard} aria-labelledby="plan-heading">
          <div className={styles.planHeader}>
            <h2 id="plan-heading" className={styles.planName}>
              {subscription.planName}
            </h2>
            <span className={styles.planBadge}>Confirmed</span>
          </div>
          <dl className={styles.planDetails}>
            <div className={styles.planRow}>
              <dt>Price</dt>
              <dd>{subscription.priceFormatted}</dd>
            </div>
            <div className={styles.planRow}>
              <dt>Billing</dt>
              <dd className={styles.capitalize}>{subscription.billingCycle}</dd>
            </div>
            <div className={styles.planRow}>
              <dt>Valid from</dt>
              <dd>{formatValidityDate(subscription.validFrom)}</dd>
            </div>
            <div className={styles.planRow}>
              <dt>Valid until</dt>
              <dd>{formatValidityDate(subscription.validUntil)}</dd>
            </div>
          </dl>
        </article>
      )}

      {isProcessing ? (
        <ProcessingScreen
          endsAt={uploadState.processingEndsAt}
          pipelineStep={uploadState.pipelineStep}
          onPipelineReady={handlePipelineReady}
          restaurantName={restaurantName}
        />
      ) : (
        <MenuUpload
          uploadStatus={uploadState.uploadStatus}
          selectedFile={uploadState.selectedFile}
          validationError={uploadState.validationError}
          uploadError={uploadState.uploadError}
          onFileSelect={handleFileSelect}
          onUpload={handleUpload}
          onRetry={handleRetry}
        />
      )}
    </div>
  )
}
