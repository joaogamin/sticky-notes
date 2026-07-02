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

  return { notes, createNote }
}
