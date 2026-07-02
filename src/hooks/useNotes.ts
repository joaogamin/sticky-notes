import { useCallback, useState } from 'react'
import type { Note, Rect } from '../types'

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

  return { notes, createNote, moveNote }
}
