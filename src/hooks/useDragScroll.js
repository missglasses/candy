import { useEffect, useRef } from 'react'

// Mouse click-and-drag scrolling. Touch and trackpad already scroll natively.
// `dragged.current` is true right after a drag so clicks can be ignored.
export default function useDragScroll(ref) {
  const dragged = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let down = false
    let startX = 0
    let startLeft = 0

    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      down = true
      dragged.current = false
      startX = e.clientX
      startLeft = el.scrollLeft
    }
    const onMove = (e) => {
      if (!down) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 5) {
        dragged.current = true
        el.classList.add('dragging')
        el.scrollLeft = startLeft - dx
      }
    }
    const onUp = () => {
      if (!down) return
      down = false
      el.classList.remove('dragging')
      setTimeout(() => (dragged.current = false), 0)
    }

    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [ref])

  return { dragged }
}
