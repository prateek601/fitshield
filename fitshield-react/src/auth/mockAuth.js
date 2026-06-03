export const ROLES = {
  OWNER: 'owner',
  ADMIN: 'admin',
}

/** Mock auth: role from route prefix — no login. */
export function getRoleFromPathname(pathname) {
  if (pathname.startsWith('/admin')) return ROLES.ADMIN
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/onboarding')) {
    return ROLES.OWNER
  }
  return ROLES.OWNER
}

export function getPanelMeta(pathname) {
  if (pathname.startsWith('/admin/final')) {
    return { panelName: 'Final Check + Production Push' }
  }
  if (pathname.startsWith('/admin/review')) {
    return { panelName: 'AI Generation + Compare + Edit' }
  }
  if (pathname.startsWith('/dashboard/menu')) {
    return { panelName: 'Review + Edit + Submit' }
  }
  if (pathname.startsWith('/onboarding')) {
    return { panelName: 'Subscription & Menu Upload' }
  }
  return { panelName: 'FitShield' }
}
