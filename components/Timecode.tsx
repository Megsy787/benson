'use client'

import { useEffect, useRef } from 'react'

const FPS = 25 // PAL — the broadcast frame rate in Kenya
const pad = (n: number) => String(n).padStart(2, '0')

/** A running HH:MM:SS:FF timecode, counted from the moment the page loads. */
export default function Timecode() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const start = performance.now()
    let lastFrame = -1
    let raf = 0

    const tick = (now: number) => {
      const total = Math.floor(((now - start) / 1000) * FPS)
      if (total !== lastFrame && ref.current) {
        lastFrame = total
        const frames = total % FPS
        const seconds = Math.floor(total / FPS)
        ref.current.textContent = `${pad(Math.floor(seconds / 3600) % 24)}:${pad(
          Math.floor(seconds / 60) % 60
        )}:${pad(seconds % 60)}:${pad(frames)}`
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <span ref={ref}>00:00:00:00</span>
}
