export const NOTE_COLORS = ['yellow', 'pink', 'blue', 'green'] as const

export type NoteColor = (typeof NOTE_COLORS)[number]

export interface Note {
  id: string
  x: number
  y: number
  width: number
  height: number
  text: string
  color: NoteColor
}
