import { useCallback, useRef, useState } from 'react'
import { MIN_NOTE_SIZE, type Rect } from '../types'
import { useNotes } from '../hooks/useNotes'
import { usePointerDrag, type DragPoint } from '../hooks/usePointerDrag'
import Note from './Note'
import TrashZone from './TrashZone'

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

function rectsIntersect(a: Rect, b: Rect): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  )
}

function rectStyle(rect: Rect): React.CSSProperties {
  return {
    transform: `translate(${rect.x}px, ${rect.y}px)`,
    width: rect.width,
    height: rect.height,
  }
}

function Board() {
  const {
    notes,
    createNote,
    moveNote,
    resizeNote,
    removeNote,
    setNoteText,
    setNoteColor,
  } = useNotes()
  const [ghost, setGhost] = useState<Rect | null>(null)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [trashActive, setTrashActive] = useState(false)
  const trashRef = useRef<HTMLDivElement>(null)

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

  const overTrash = useCallback((rect: Rect): boolean => {
    const trash = trashRef.current?.getBoundingClientRect()
    return trash !== undefined && rectsIntersect(rect, trash)
  }, [])

  const startNoteDrag = useCallback((id: string) => setDraggingId(id), [])

  const dragNote = useCallback(
    (id: string, rect: Rect) => {
      moveNote(id, rect.x, rect.y)
      setTrashActive(overTrash(rect))
    },
    [moveNote, overTrash],
  )

  const endNoteDrag = useCallback(
    (id: string, rect: Rect) => {
      setDraggingId(null)
      setTrashActive(false)
      if (overTrash(rect)) removeNote(id)
    },
    [overTrash, removeNote],
  )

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
        <Note
          key={note.id}
          note={note}
          dimmed={trashActive && note.id === draggingId}
          onMove={dragNote}
          onResize={resizeNote}
          onDragStart={startNoteDrag}
          onDragEnd={endNoteDrag}
          onTextChange={setNoteText}
          onColorChange={setNoteColor}
        />
      ))}
      {ghost && <div className="ghost" style={rectStyle(ghost)} />}
      {notes.length === 0 && !ghost && (
        <p className="board-hint">Click and drag on the board to create a note</p>
      )}
      <TrashZone ref={trashRef} active={trashActive} />
    </div>
  )
}

export default Board
