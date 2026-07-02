export const NOTE_COLORS = ['yellow', 'pink', 'blue', 'green'] as const

/* Doubles as the accidental-click guard when drawing new notes */
export const MIN_NOTE_SIZE = 60

export type NoteColor = (typeof NOTE_COLORS)[number]

export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export interface Note extends Rect {
  id: string
  text: string
  color: NoteColor
}
