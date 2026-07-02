import { useRef } from 'react'

export interface DragPoint {
  x: number
  y: number
  dx: number
  dy: number
}

interface DragOptions {
  onStart?: (point: DragPoint) => void
  onMove?: (point: DragPoint) => void
  onEnd?: (point: DragPoint) => void
}

/**
 * Shared pointer-drag behavior for drawing, moving and resizing.
 * Pointer capture keeps events flowing to the element even when the cursor
 * outruns it, so no window-level listeners are needed.
 */
export function usePointerDrag({ onStart, onMove, onEnd }: DragOptions) {
  const origin = useRef<{ x: number; y: number } | null>(null)

  const toPoint = (e: React.PointerEvent): DragPoint => ({
    x: e.clientX,
    y: e.clientY,
    dx: e.clientX - (origin.current?.x ?? e.clientX),
    dy: e.clientY - (origin.current?.y ?? e.clientY),
  })

  return {
    onPointerDown(e: React.PointerEvent) {
      if (e.button !== 0) return
      e.currentTarget.setPointerCapture(e.pointerId)
      origin.current = { x: e.clientX, y: e.clientY }
      onStart?.(toPoint(e))
    },
    onPointerMove(e: React.PointerEvent) {
      if (!origin.current) return
      onMove?.(toPoint(e))
    },
    onPointerUp(e: React.PointerEvent) {
      if (!origin.current) return
      const point = toPoint(e)
      origin.current = null
      onEnd?.(point)
    },
  }
}
