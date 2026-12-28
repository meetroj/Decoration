import { useEffect, useRef } from 'react'

// Sways the curtain painted into pink-bloom-bg.png: each 2px row is stretched on one side of a fold
// and squeezed on the other, so it moves inside the curtain while its outer edges stay put.
// All numbers are pixels of the image. Replace an image and its numbers must be re-measured.
// Phones use a different image (mobile-bloom.jpg), so they have their own outline; same breakpoint as index.css.
const W = 320, H = 800
// [y, right edge of the curtain at that height, how far it swings]
const wide = { src: '/images/pink-bloom-bg.webp', shape: [[0, 290, 0], [130, 180, 13], [285, 34, 0], [430, 82, 9], [600, 112, 18], [800, 130, 22]] }
const narrow = { src: '/images/mobile-bloom.jpg', shape: [[0, 290, 0], [130, 215, 20], [365, 26, 0], [520, 66, 14], [680, 84, 26], [800, 92, 30]] }

function Curtain() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!, g = canvas.getContext('2d')!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const image = new Image(), phone = matchMedia('(max-width: 540px)')
    let { shape } = wide
    let frame = 0, drawn = 0
    const draw = (time: number) => {
      frame = requestAnimationFrame(draw)
      if (time - drawn < 32) return // 30fps is plenty for a slow sway, and leaves room for scrolling
      drawn = time
      g.drawImage(image, 0, 0, W, H, 0, 0, W, H)
      for (let y = 0, i = 0; y < H; y += 2) {
        if (y > shape[i + 1][0]) i++
        const [y0, r0, a0] = shape[i], [y1, r1, a1] = shape[i + 1], k = (y - y0) / (y1 - y0)
        const right = r0 + (r1 - r0) * k, fold = right * 0.55
        const swing = (a0 + (a1 - a0) * k) * (Math.sin(time / 800 - y / 170) + 0.35 * Math.sin(time / 370 - y / 60))
        const dx = Math.max(-fold * 0.5, Math.min((right - fold) * 0.5, swing))
        g.drawImage(image, 0, y, fold, 2, 0, y, fold + dx, 2)
        g.drawImage(image, fold, y, right - fold, 2, fold + dx, y, right - fold - dx, 2)
      }
    }
    // Only animate while on screen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && image.naturalWidth) frame = requestAnimationFrame(draw)
    })
    image.onload = () => { watcher.unobserve(canvas); watcher.observe(canvas) }
    const pick = () => { const art = phone.matches ? narrow : wide; shape = art.shape; image.src = art.src }
    pick()
    phone.addEventListener('change', pick)
    return () => { image.onload = null; phone.removeEventListener('change', pick); watcher.disconnect(); cancelAnimationFrame(frame) }
  }, [])
  return <canvas ref={ref} className="bloom-curtain" width={W} height={H} aria-hidden="true" />
}

export default Curtain
