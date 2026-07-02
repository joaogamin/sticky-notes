import { useState } from 'react'
import type { Rect } from '../types'
import { useNotes } from '../hooks/useNotes'
import { usePointerDrag, type DragPoint } from '../hooks/usePointerDrag'
import Note from './Note'

const MIN_NOTE_SIZE = 60

/* The board fills the viewport, so client coordinates map 1:1 to board
   coordinates. Normalizes drags in any direction into a positive rect. */
function dragRect(p: DragPoint): Rect {
  return {
    x: Math.min(p.x - p.dx, p.x),
    y: Math.min(p.y - p.dy, p.y),
    width: Math.abs(p.dx),
    height: Math.abs(p.dy),
  }
}

function rectStyle(rect: Rect): React.CSSProperties {
  return {
    transform: `translate(${rect.x}px, ${rect.y}px)`,
    width: rect.width,
    height: rect.height,
  }
}

function Board() {
  const { notes, createNote, moveNote } = useNotes()
  const [ghost, setGhost] = useState<Rect | null>(null)

  const drawDrag = usePointerDrag({
    onMove: (p) => setGhost(dragRect(p)),
    onEnd: (p) => {
      setGhost(null)
      const rect = dragRect(p)
      if (rect.width >= MIN_NOTE_SIZE && rect.height >= MIN_NOTE_SIZE) {
        createNote(rect)
      }
    },
  })

  return (
    <div
      className="board"
      {...drawDrag}
      onPointerDown={(e) => {
        // Only start drawing on the board surface itself, not on a note
        if (e.target === e.currentTarget) drawDrag.onPointerDown(e)
      }}
    >
      {notes.map((note) => (
        <Note key={note.id} note={note} onMove={moveNote} />
      ))}
      {ghost && <div className="ghost" style={rectStyle(ghost)} />}
      {notes.length === 0 && !ghost && (
        <p className="board-hint">Click and drag on the board to create a note</p>
      )}
    </div>
  )
}

export default Board
