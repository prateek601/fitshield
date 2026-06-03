import { useCallback, useMemo } from 'react'
import { formatCountdown } from '../../utils/formatCountdown'
import StatusIndicator from './StatusIndicator'
import { useCountdown } from './useCountdown'
import styles from './OnboardingPanel.module.css'

export default function ProcessingScreen({
  endsAt,
  pipelineStep,
  onPipelineReady,
  restaurantName,
}) {
  const handleComplete = useCallback(() => {
    onPipelineReady()
  }, [onPipelineReady])

  const remainingSeconds = useCountdown(endsAt, handleComplete)
  const display = formatCountdown(remainingSeconds)
  const [hours, minutes, seconds] = useMemo(() => display.split(':'), [display])

  return (
    <section
      className={styles.processingSection}
      aria-labelledby="processing-heading"
    >
      <h2 id="processing-heading" className={styles.sectionTitle}>
        {restaurantName}
      </h2>
      <p className={styles.processingMessage}>
        Our team is preparing your menu
      </p>

      <div
        className={styles.countdown}
        role="timer"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`${hours} hours, ${minutes} minutes, ${seconds} seconds remaining`}
      >
        <div className={styles.countdownUnit}>
          <span className={styles.countdownValue}>{hours}</span>
          <span className={styles.countdownLabel}>Hours</span>
        </div>
        <span className={styles.countdownSep} aria-hidden="true">
          :
        </span>
        <div className={styles.countdownUnit}>
          <span className={styles.countdownValue}>{minutes}</span>
          <span className={styles.countdownLabel}>Minutes</span>
        </div>
        <span className={styles.countdownSep} aria-hidden="true">
          :
        </span>
        <div className={styles.countdownUnit}>
          <span className={styles.countdownValue}>{seconds}</span>
          <span className={styles.countdownLabel}>Seconds</span>
        </div>
      </div>

      <StatusIndicator currentStep={pipelineStep} />
    </section>
  )
}
