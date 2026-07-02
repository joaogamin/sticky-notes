import { memo, useRef } from 'react'
import type { Note as NoteData } from '../types'
import { usePointerDrag } from '../hooks/usePointerDrag'

interface NoteProps {
  note: NoteData
  onMove: (id: string, x: number, y: number) => void
}

function Note({ note, onMove }: NoteProps) {
  // Note position at drag start; deltas are applied on top of it
  const origin = useRef({ x: note.x, y: note.y })

  const moveDrag = usePointerDrag({
    onStart: () => {
      origin.current = { x: note.x, y: note.y }
    },
    onMove: (p) => onMove(note.id, origin.current.x + p.dx, origin.current.y + p.dy),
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
    />
  )
}

export default memo(Note)
