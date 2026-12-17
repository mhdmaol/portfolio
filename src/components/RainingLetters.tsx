import { useEffect, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const COLUMN_WIDTH = 1024
const FONT = 16
const FPS = 20

const rand = () => CHARS[Math.floor(Math.random() * CHARS.length)]

/**
 * White falling A–Z/0–9 letters in the side gutters only. Nothing shows when the viewport is no wider than the 1024px column
 * (phones, small laptops). Paused when the tab is hidden; static under reduced motion.
 */
export function RainingLetters() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let xs: number[] = []
    let ys: number[] = []
    let raf = 0
    let last = 0

    const setup = () => {
      const dpr = window.devicePixelRatio || 1
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, w, h)
      ctx.font = `${FONT}px ui-monospace, monospace`
      const gutter = Math.max(0, (w - COLUMN_WIDTH) / 2)
      xs = []
      for (let x = 0; x + FONT <= gutter; x += FONT) xs.push(x)
      for (let x = w - gutter; x + FONT <= w; x += FONT) xs.push(x)
      ys = xs.map(() => Math.random() * -h)
      if (reduced) {
        ctx.fillStyle = '#fff'
        for (const x of xs)
          for (let y = FONT; y < h; y += FONT) if (Math.random() < 0.35) ctx.fillText(rand(), x, y)
      }
    }

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      if (t - last < 1000 / FPS) return
      last = t
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.fillStyle = 'rgba(0,0,0,0.12)'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = '#fff'
      for (let i = 0; i < xs.length; i++) {
        ctx.fillText(rand(), xs[i], ys[i])
        ys[i] += FONT
        if (ys[i] > h && Math.random() > 0.97) ys[i] = 0
      }
    }

    const start = () => {
      if (!reduced && !document.hidden && !raf) raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const onVisibility = () => (document.hidden ? stop() : start())
    const onResize = () => setup()

    setup()
    start()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)
    return () => {
      stop()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 hidden h-full w-full opacity-[0.18] md:block"
    />
  )
}
