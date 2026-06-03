import styles from './FinalReviewPanel.module.css'

function formatLiveTime(iso) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'full',
    timeStyle: 'medium',
  }).format(new Date(iso))
}

export default function LiveSuccessScreen({ restaurantName, liveAt, ownerNotified }) {
  return (
    <div className={styles.liveScreen} role="status">
      <div className={styles.liveAnimation} aria-hidden="true">
        <span className={styles.liveRing} />
        <span className={styles.liveCheck}>✓</span>
      </div>
      <h1 className={styles.liveTitle}>Menu is live</h1>
      <p className={styles.liveRestaurant}>{restaurantName}</p>
      {liveAt && (
        <p className={styles.liveTime}>Went live: {formatLiveTime(liveAt)}</p>
      )}
      {ownerNotified && (
        <span className={styles.notifyBadge}>Owner notified</span>
      )}
    </div>
  )
}
