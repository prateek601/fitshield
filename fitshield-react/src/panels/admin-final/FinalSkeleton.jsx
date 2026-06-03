import styles from './FinalReviewPanel.module.css'

export default function FinalSkeleton() {
  return (
    <div className={styles.page} aria-busy="true" aria-label="Loading diff">
      <div className={`${styles.skeleton} ${styles.skeletonBar}`} />
      <div className={styles.skeletonDiffHeader} />
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className={`${styles.skeleton} ${styles.skeletonRow}`} />
      ))}
    </div>
  )
}
