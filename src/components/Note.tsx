import { memo, useRef } from 'react'
import type { Note as NoteData } from '../types'
import { usePointerDrag } from '../hooks/usePointerDrag'

interface NoteProps {
  note: NoteData
  onMove: (id: string, x: number, y: number) => void
  onResize: (id: string, width: number, height: number) => void
}

function Note({ note, onMove, onResize }: NoteProps) {
  // Note geometry at drag start; deltas are applied on top of it
  const origin = useRef({ x: note.x, y: note.y, width: note.width, height: note.height })

  const startDrag = () => {
    origin.current = { x: note.x, y: note.y, width: note.width, height: note.height }
  }

  const moveDrag = usePointerDrag({
    onStart: startDrag,
    onMove: (p) => onMove(note.id, origin.current.x + p.dx, origin.current.y + p.dy),
  })

  const resizeDrag = usePointerDrag({
    onStart: startDrag,
    onMove: (p) =>
      onResize(note.id, origin.current.width + p.dx, origin.current.height + p.dy),
  })

  return (
    <div
      className="note"
      style={{
        transform: `translate(${note.x}px, ${note.y}px)`,
        width: note.width,
        height: note.height,
      }}
      {...moveDrag}
    >
      <div
        className="note-resize"
        {...resizeDrag}
        onPointerDown={(e) => {
          e.stopPropagation() // don't start a move drag from the handle
          resizeDrag.onPointerDown(e)
        }}
      />
    </div>
  )
}

export default memo(Note)
