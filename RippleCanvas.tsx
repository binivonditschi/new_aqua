import { useEffect, useRef } from 'react'

/**
 * Interactive water-ripple surface.
 * Classic two-buffer wave simulation rendered with specular-ish shading,
 * cursor movement disturbs the surface. Colors follow the site palette.
 */
export default function RippleCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf = 0
    let W = 0
    let H = 0
    // simulation resolution (coarser than canvas for speed)
    const SCALE = 3
    let sw = 0
    let sh = 0
    let buf1: Float32Array = new Float32Array(0)
    let buf2: Float32Array = new Float32Array(0)
    let img: ImageData | null = null

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      W = Math.max(1, Math.floor(rect.width))
      H = Math.max(1, Math.floor(rect.height))
      canvas.width = W
      canvas.height = H
      sw = Math.max(2, Math.floor(W / SCALE))
      sh = Math.max(2, Math.floor(H / SCALE))
      buf1 = new Float32Array(sw * sh)
      buf2 = new Float32Array(sw * sh)
      img = ctx.createImageData(sw, sh)
    }
    resize()

    const disturb = (x: number, y: number, strength: number, radius: number) => {
      const cx = Math.floor(x / SCALE)
      const cy = Math.floor(y / SCALE)
      for (let j = -radius; j <= radius; j++) {
        for (let i = -radius; i <= radius; i++) {
          const px = cx + i
          const py = cy + j
          if (px < 1 || py < 1 || px >= sw - 1 || py >= sh - 1) continue
          const d = Math.sqrt(i * i + j * j)
          if (d <= radius) {
            buf1[py * sw + px] += strength * (1 - d / radius)
          }
        }
      }
    }

    let lastX = -1
    let lastY = -1
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return
      if (lastX >= 0) {
        const dist = Math.hypot(x - lastX, y - lastY)
        const steps = Math.min(12, Math.max(1, Math.floor(dist / 6)))
        for (let s = 0; s < steps; s++) {
          const ix = lastX + ((x - lastX) * s) / steps
          const iy = lastY + ((y - lastY) * s) / steps
          disturb(ix, iy, 2.2, 3)
        }
      } else {
        disturb(x, y, 2.2, 3)
      }
      lastX = x
      lastY = y
    }

    // ambient droplets so the surface is alive without a cursor
    const drop = () => {
      disturb(Math.random() * W, Math.random() * H, 2.5 + Math.random() * 3, 2)
    }
    const dropTimer = window.setInterval(drop, reduced ? 4000 : 1400)

    // base gradient colors (deep teal -> abyss), cached per resize
    let baseTop = [10, 62, 60]
    let baseBot = [3, 38, 37]

    const step = () => {
      // wave propagation with damping
      for (let y = 1; y < sh - 1; y++) {
        const row = y * sw
        for (let x = 1; x < sw - 1; x++) {
          const i = row + x
          let v = (buf1[i - 1] + buf1[i + 1] + buf1[i - sw] + buf1[i + sw]) / 2 - buf2[i]
          v *= 0.986
          buf2[i] = v
        }
      }
      const t = buf1
      buf1 = buf2
      buf2 = t

      if (img) {
        const data = img.data
        for (let y = 0; y < sh; y++) {
          const row = y * sw
          const gMix = y / sh
          const br = baseTop[0] + (baseBot[0] - baseTop[0]) * gMix
          const bg = baseTop[1] + (baseBot[1] - baseTop[1]) * gMix
          const bb = baseTop[2] + (baseBot[2] - baseTop[2]) * gMix
          for (let x = 0; x < sw; x++) {
            const i = row + x
            // slope-based highlight
            const left = x > 0 ? buf1[i - 1] : 0
            const right = x < sw - 1 ? buf1[i + 1] : 0
            const shade = (left - right) * 22
            const h = buf1[i] * 6
            const p = i * 4
            data[p] = clamp(br + shade + h)
            data[p + 1] = clamp(bg + shade * 1.35 + h * 1.35)
            data[p + 2] = clamp(bb + shade * 1.3 + h * 1.3)
            data[p + 3] = 255
          }
        }
        // draw small then scale up (softens the sim)
        const off = document.createElement('canvas')
        off.width = sw
        off.height = sh
        const octx = off.getContext('2d')
        if (octx) {
          octx.putImageData(img, 0, 0)
          ctx.imageSmoothingEnabled = true
          ctx.drawImage(off, 0, 0, W, H)
        }
      }
      raf = requestAnimationFrame(step)
    }

    const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v)

    if (reduced) {
      // static gradient, no loop
      const grad = ctx.createLinearGradient(0, 0, 0, H)
      grad.addColorStop(0, `rgb(${baseTop[0]},${baseTop[1]},${baseTop[2]})`)
      grad.addColorStop(1, `rgb(${baseBot[0]},${baseBot[1]},${baseBot[2]})`)
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, W, H)
    } else {
      raf = requestAnimationFrame(step)
      canvas.addEventListener('pointermove', onMove)
      canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect()
        disturb(e.clientX - rect.left, e.clientY - rect.top, 7, 5)
      })
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(dropTimer)
      canvas.removeEventListener('pointermove', onMove)
      ro.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
