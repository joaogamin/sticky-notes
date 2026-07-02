import { memo, useRef, useState } from 'react'
import { NOTE_COLORS, type Note as NoteData, type NoteColor, type Rect } from '../types'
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
  onColorChange: (id: string, color: NoteColor) => void
}

function Note({
  note,
  dimmed,
  onMove,
  onResize,
  onDragStart,
  onDragEnd,
  onTextChange,
  onColorChange,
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
      className={`note note-${note.color}${dimmed ? ' note-dimmed' : ''}`}
      style={{
        transform: `translate(${note.x}px, ${note.y}px)`,
        width: note.width,
        height: note.height,
      }}
      {...moveDrag}
      onDoubleClick={() => setEditing(true)}
    >
      <div
        className="note-colors"
        onPointerDown={(e) => e.stopPropagation()} // picking a color is not a drag
        onDoubleClick={(e) => e.stopPropagation()}
      >
        {NOTE_COLORS.map((color) => (
          <button
            key={color}
            type="button"
            className={`note-color note-${color}`}
            aria-label={`Set color to ${color}`}
            aria-pressed={color === note.color}
            onClick={() => onColorChange(note.id, color)}
          />
        ))}
      </div>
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
