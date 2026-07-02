export const NOTE_COLORS = ['yellow', 'pink', 'blue', 'green'] as const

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
