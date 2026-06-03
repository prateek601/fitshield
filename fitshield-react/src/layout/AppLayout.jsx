import { Outlet, useLocation } from 'react-router-dom'
import { getPanelMeta, getRoleFromPathname, ROLES } from '../auth/mockAuth'
import styles from './AppLayout.module.css'

function RoleBadge({ role }) {
  const isAdmin = role === ROLES.ADMIN
  return (
    <span
      className={`${styles.roleBadge} ${isAdmin ? styles.roleAdmin : styles.roleOwner}`}
    >
      {isAdmin ? 'Admin' : 'Owner'}
    </span>
  )
}

export default function AppLayout() {
  const { pathname } = useLocation()
  const role = getRoleFromPathname(pathname)
  const { panelName } = getPanelMeta(pathname)

  return (
    <div className={styles.layout}>
      <header className={styles.navbar}>
        <div className={styles.navBrand}>
          <div className={styles.logo}>
            <span className={styles.logoMark} aria-hidden="true">
              B
            </span>
            <span className={styles.logoText}>
              <span className={styles.logoTitle}>Bridge</span>
              <span className={styles.logoSub}>by FitShield</span>
            </span>
          </div>
        </div>

        <div className={styles.navCenter}>
          <span className={styles.panelLabel}>Panel</span>
          <span className={styles.panelName}>{panelName}</span>
        </div>

        <div className={styles.navEnd}>
          <RoleBadge role={role} />
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
