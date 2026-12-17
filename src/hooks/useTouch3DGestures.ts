import { useEffect, useRef } from 'react'

export interface Touch3DGestureOptions {
  readonly minZoom?: number
  readonly maxZoom?: number
  readonly minRotX?: number
  readonly maxRotX?: number
  readonly rotateSensitivity?: number
  readonly pinchSensitivity?: number
}

export interface Touch3DGestureState {
  rotX: number
  rotY: number
  zoomFactor: number
  isDragging: boolean
  lastDragEndTime: number
}

const DRAG_THRESHOLD_PX = 8

function getTouchDistance(t1: Touch, t2: Touch): number {
  const dx = t1.clientX - t2.clientX
  const dy = t1.clientY - t2.clientY
  return Math.hypot(dx, dy)
}

/**
 * Attaches smooth one-finger rotation and two-finger pinch-to-zoom gestures
 * to a Three.js canvas element while preserving native vertical page scrolling
 * and tap-to-select behaviour on 3D target nodes.
 */
export function useTouch3DGestures(
  domElement: HTMLElement | null,
  options: Touch3DGestureOptions = {},
) {
  const {
    minZoom = 0.7,
    maxZoom = 1.42,
    minRotX = -0.75,
    maxRotX = 0.75,
    rotateSensitivity = 0.0075,
    pinchSensitivity = 0.0045,
  } = options

  const stateRef = useRef<Touch3DGestureState>({
    rotX: 0,
    rotY: 0,
    zoomFactor: 1,
    isDragging: false,
    lastDragEndTime: 0,
  })

  useEffect(() => {
    if (!domElement) return

    let mode: 'idle' | 'pending' | 'rotate' | 'scroll' | 'pinch' = 'idle'
    let startX = 0
    let startY = 0
    let lastX = 0
    let lastY = 0
    let lastPinchDist = 0

    const clamp = (val: number, min: number, max: number) =>
      Math.max(min, Math.min(max, val))

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const t = e.touches[0]
        mode = 'pending'
        startX = t.clientX
        startY = t.clientY
        lastX = t.clientX
        lastY = t.clientY
      } else if (e.touches.length === 2) {
        mode = 'pinch'
        stateRef.current.isDragging = true
        lastPinchDist = getTouchDistance(e.touches[0], e.touches[1])
      }
    }

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault()
        mode = 'pinch'
        stateRef.current.isDragging = true

        const dist = getTouchDistance(e.touches[0], e.touches[1])
        if (lastPinchDist > 0) {
          const delta = lastPinchDist - dist
          stateRef.current.zoomFactor = clamp(
            stateRef.current.zoomFactor + delta * pinchSensitivity,
            minZoom,
            maxZoom,
          )
        }
        lastPinchDist = dist
        return
      }

      if (e.touches.length !== 1) return
      const t = e.touches[0]

      if (mode === 'pending') {
        const totalDx = t.clientX - startX
        const totalDy = t.clientY - startY
        const dist = Math.hypot(totalDx, totalDy)

        if (dist < DRAG_THRESHOLD_PX) return

        // Predominantly vertical swipe -> let browser scroll the page naturally
        if (Math.abs(totalDy) >= Math.abs(totalDx) * 1.15) {
          mode = 'scroll'
          return
        }

        // Predominantly horizontal/diagonal drag -> engage 3D object rotation
        mode = 'rotate'
        stateRef.current.isDragging = true
        lastX = t.clientX
        lastY = t.clientY
      }

      if (mode === 'rotate') {
        e.preventDefault()
        const dx = t.clientX - lastX
        const dy = t.clientY - lastY
        lastX = t.clientX
        lastY = t.clientY

        stateRef.current.rotY += dx * rotateSensitivity
        stateRef.current.rotX = clamp(
          stateRef.current.rotX + dy * rotateSensitivity,
          minRotX,
          maxRotX,
        )
      }
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length === 0) {
        if (mode === 'rotate' || mode === 'pinch') {
          stateRef.current.lastDragEndTime = performance.now()
        }
        stateRef.current.isDragging = false
        mode = 'idle'
        lastPinchDist = 0
      } else if (e.touches.length === 1 && mode === 'pinch') {
        // Transition smoothly back to single-finger pending state
        const t = e.touches[0]
        mode = 'pending'
        startX = t.clientX
        startY = t.clientY
        lastX = t.clientX
        lastY = t.clientY
        lastPinchDist = 0
      }
    }

    domElement.addEventListener('touchstart', onTouchStart, { passive: true })
    domElement.addEventListener('touchmove', onTouchMove, { passive: false })
    domElement.addEventListener('touchend', onTouchEnd, { passive: true })
    domElement.addEventListener('touchcancel', onTouchEnd, { passive: true })

    return () => {
      domElement.removeEventListener('touchstart', onTouchStart)
      domElement.removeEventListener('touchmove', onTouchMove)
      domElement.removeEventListener('touchend', onTouchEnd)
      domElement.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [
    domElement,
    minZoom,
    maxZoom,
    minRotX,
    maxRotX,
    rotateSensitivity,
    pinchSensitivity,
  ])

  return stateRef
}
