import { useCallback, useEffect, useState } from 'react'
import {
  MIN_NOTE_SIZE,
  NOTE_COLORS,
  type Note,
  type NoteColor,
  type Rect,
} from '../types'

const STORAGE_KEY = 'sticky-notes'

function isNote(value: unknown): value is Note {
  if (typeof value !== 'object' || value === null) return false
  const note = value as Record<string, unknown>
  return (
    typeof note.id === 'string' &&
    typeof note.x === 'number' &&
    typeof note.y === 'number' &&
    typeof note.width === 'number' &&
    typeof note.height === 'number' &&
    typeof note.text === 'string' &&
    NOTE_COLORS.includes(note.color as NoteColor)
  )
}

/* Corrupt or legacy data degrades to an empty board instead of crashing */
function loadNotes(): Note[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter(isNote) : []
  } catch {
    return []
  }
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadNotes)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const createNote = useCallback((rect: Rect) => {
    setNotes((notes) => [
      ...notes,
      { id: crypto.randomUUID(), ...rect, text: '', color: 'yellow' },
    ])
  }, [])

  const moveNote = useCallback((id: string, x: number, y: number) => {
    setNotes((notes) =>
      notes.map((note) => (note.id === id ? { ...note, x, y } : note)),
    )
  }, [])

  const resizeNote = useCallback((id: string, width: number, height: number) => {
    setNotes((notes) =>
      notes.map((note) =>
        note.id === id
          ? {
              ...note,
              width: Math.max(width, MIN_NOTE_SIZE),
              height: Math.max(height, MIN_NOTE_SIZE),
            }
          : note,
      ),
    )
  }, [])

  const removeNote = useCallback((id: string) => {
    setNotes((notes) => notes.filter((note) => note.id !== id))
  }, [])

  const setNoteText = useCallback((id: string, text: string) => {
    setNotes((notes) =>
      notes.map((note) => (note.id === id ? { ...note, text } : note)),
    )
  }, [])

  const setNoteColor = useCallback((id: string, color: NoteColor) => {
    setNotes((notes) =>
      notes.map((note) => (note.id === id ? { ...note, color } : note)),
    )
  }, [])

  return {
    notes,
    createNote,
    moveNote,
    resizeNote,
    removeNote,
    setNoteText,
    setNoteColor,
  }
}
