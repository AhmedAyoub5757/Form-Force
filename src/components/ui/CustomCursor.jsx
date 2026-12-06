import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined

    const cursor = cursorRef.current
    let frame = 0
    let targetX = -100
    let targetY = -100
    let currentX = targetX
    let currentY = targetY

    const render = () => {
      currentX += (targetX - currentX) * 0.22
      currentY += (targetY - currentY) * 0.22
      cursor.style.left = `${currentX}px`
      cursor.style.top = `${currentY}px`

      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        frame = window.requestAnimationFrame(render)
      } else {
        frame = 0
      }
    }

    const onPointerMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      cursor.classList.add('is-visible')
      if (!frame) frame = window.requestAnimationFrame(render)
    }

    const onPointerOver = (event) => {
      const target = event.target instanceof Element
        ? event.target.closest('a, button, [role="button"], input, select, textarea')
        : null
      cursor.classList.toggle('is-interactive', Boolean(target))
    }

    const onPointerDown = () => cursor.classList.add('is-pressed')
    const onPointerUp = () => cursor.classList.remove('is-pressed')
    const onPointerLeave = () => cursor.classList.remove('is-visible')
    const onPointerEnter = () => cursor.classList.add('is-visible')

    document.addEventListener('pointermove', onPointerMove)
    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('pointerup', onPointerUp)
    document.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('pointerenter', onPointerEnter)

    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('pointerenter', onPointerEnter)
    }
  }, [])

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <span className="custom-cursor__ring" />
      <span className="custom-cursor__dot" />
    </div>
  )
}
