import styles from './OnboardingPanel.module.css'
import { PIPELINE_STEP } from './uploadReducer'

const STEPS = [
  { id: PIPELINE_STEP.UPLOADED, label: 'Uploaded' },
  { id: PIPELINE_STEP.PROCESSING, label: 'Processing' },
  { id: PIPELINE_STEP.READY, label: 'Ready for review' },
]

function stepState(stepId, currentStep) {
  const order = STEPS.map((s) => s.id)
  const currentIndex = order.indexOf(currentStep)
  const stepIndex = order.indexOf(stepId)

  if (stepIndex < currentIndex) return 'complete'
  if (stepIndex === currentIndex) return 'active'
  return 'pending'
}

export default function StatusIndicator({ currentStep }) {
  return (
    <ol className={styles.statusTrack} aria-label="Menu preparation progress">
      {STEPS.map((step, index) => {
        const state = stepState(step.id, currentStep)
        return (
          <li
            key={step.id}
            className={`${styles.statusStep} ${styles[`status_${state}`]}`}
          >
            <span className={styles.statusMarker} aria-hidden="true">
              {state === 'complete' ? '✓' : index + 1}
            </span>
            <span className={styles.statusLabel}>{step.label}</span>
            {index < STEPS.length - 1 && (
              <span className={styles.statusConnector} aria-hidden="true" />
            )}
          </li>
        )
      })}
    </ol>
  )
}
