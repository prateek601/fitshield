import { useEffect, useState } from 'react'

export function useCountdown(endsAt, onComplete) {
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    endsAt ? Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)) : 0,
  )

  useEffect(() => {
    if (!endsAt) return undefined

    const tick = () => {
      const next = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))
      setRemainingSeconds(next)
      if (next === 0) onComplete?.()
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [endsAt, onComplete])

  return remainingSeconds
}
