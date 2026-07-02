import { memo, useRef, useState } from 'react'
import type { Note as NoteData, Rect } from '../types'
import { usePointerDrag } from '../hooks/usePointerDrag'

interface NoteProps {
  note: NoteData
  /** Visual feedback while hovering the trash zone */
  dimmed: boolean
  onMove: (id: string, rect: Rect) => void
  onResize: (id: string, width: number, height: number) => void
  onDragStart: (id: string) => void
  onDragEnd: (id: string, rect: Rect) => void
  onTextChange: (id: string, text: string) => void
}

function Note({
  note,
  dimmed,
  onMove,
  onResize,
  onDragStart,
  onDragEnd,
  onTextChange,
}: NoteProps) {
  const [editing, setEditing] = useState(false)
  // Note geometry at drag start; deltas are applied on top of it
  const origin = useRef({ x: note.x, y: note.y, width: note.width, height: note.height })

  const startDrag = () => {
    origin.current = { x: note.x, y: note.y, width: note.width, height: note.height }
  }

  const moveDrag = usePointerDrag({
    onStart: () => {
      startDrag()
      onDragStart(note.id)
    },
    onMove: (p) =>
      onMove(note.id, {
        x: origin.current.x + p.dx,
        y: origin.current.y + p.dy,
        width: note.width,
        height: note.height,
      }),
    onEnd: () => onDragEnd(note.id, note),
  })

  const resizeDrag = usePointerDrag({
    onStart: startDrag,
    onMove: (p) =>
      onResize(note.id, origin.current.width + p.dx, origin.current.height + p.dy),
  })

  return (
    <div
      className={dimmed ? 'note note-dimmed' : 'note'}
      style={{
        transform: `translate(${note.x}px, ${note.y}px)`,
        width: note.width,
        height: note.height,
      }}
      {...moveDrag}
      onDoubleClick={() => setEditing(true)}
    >
      {editing ? (
        <textarea
          className="note-text"
          value={note.text}
          autoFocus
          onChange={(e) => onTextChange(note.id, e.target.value)}
          onBlur={() => setEditing(false)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') e.currentTarget.blur()
          }}
          onPointerDown={(e) => e.stopPropagation()} // typing/selecting is not a drag
        />
      ) : (
        <div className="note-text">{note.text}</div>
      )}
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
