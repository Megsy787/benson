'use client'

import { useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'

const subscribe = () => () => {}

/**
 * Theme switch labelled the way a camera labels white balance:
 * 3200K (tungsten) is the dark theme, 5600K (daylight) is the light one.
 */
export default function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  // False on the server and during hydration, true afterwards — avoids a markup mismatch.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
  const isLight = mounted && resolvedTheme === 'light'

  return (
    <div className="wb-switch" role="group" aria-label="Colour theme">
      <button
        type="button"
        aria-pressed={!isLight}
        aria-label="Dark theme (tungsten, 3200K)"
        title="Dark theme"
        onClick={() => setTheme('dark')}
      >
        3200K
      </button>
      <button
        type="button"
        aria-pressed={isLight}
        aria-label="Light theme (daylight, 5600K)"
        title="Light theme"
        onClick={() => setTheme('light')}
      >
        5600K
      </button>
    </div>
  )
}
