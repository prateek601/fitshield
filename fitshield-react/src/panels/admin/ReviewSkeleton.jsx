import styles from './AdminReviewPanel.module.css'

export default function ReviewSkeleton() {
  return (
    <div className={styles.page} aria-busy="true" aria-label="Loading menu review">
      <div className={`${styles.skeleton} ${styles.skeletonBar}`} />
      <div className={styles.compare}>
        <div className={`${styles.skeleton} ${styles.skeletonPanel}`} />
        <div className={styles.skeletonList}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={`${styles.skeleton} ${styles.skeletonCard}`} />
          ))}
        </div>
      </div>
    </div>
  )
}
