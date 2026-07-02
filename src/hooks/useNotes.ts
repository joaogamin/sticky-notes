import { useCallback, useState } from 'react'
import { MIN_NOTE_SIZE, type Note, type NoteColor, type Rect } from '../types'

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([])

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
