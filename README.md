# Sticky Notes

A single-page application for managing sticky notes on a virtual board, built as a front-end technical assessment. Pure React + TypeScript — no UI libraries, no drag-and-drop libraries, no state managers.

## Features

### Core

- [x] Create a note of a specified size at a specified position — click and drag on an empty area of the board to draw the note
- [x] Resize a note by dragging its bottom-right corner handle
- [x] Move a note by dragging
- [x] Remove a note by dropping it on the trash zone (the zone highlights while a note hovers it)

### Bonus

- [x] Edit note text — double-click a note to open an inline editor
- [x] Note colors — hover a note to reveal the color palette
- [x] Local storage persistence — notes are restored on page load
- [ ] Bring-to-front on overlapping notes (out of scope)
- [ ] Saving notes to a REST API (out of scope)

## Getting Started

Prerequisites: Node.js 20+.

```sh
npm install
npm run dev       # start the dev server
```

Other scripts:

```sh
npm run build     
npm run preview  
npm run lint     
```

## Architecture

All application state is a single `Note[]` array owned by the `useNotes` hook — the single source of truth for every note's position, size, text and color. The hook exposes small, stable (`useCallback`) actions (`createNote`, `moveNote`, `resizeNote`, `removeNote`, `setNoteText`, `setNoteColor`) that components call directly; no external state manager is used by design, keeping the data flow trivially traceable. The same hook owns persistence: state is lazily initialized from `localStorage` through a type guard that validates the parsed JSON (corrupt data degrades to an empty board), and a `useEffect` writes back on every change.

All three drag interactions — drawing a new note, moving and resizing — share one small hook, `usePointerDrag`, built on Pointer Events with `setPointerCapture`. Capturing the pointer keeps events flowing to the element even when the cursor outruns it during a fast drag, which removes the need for window-level `mousemove`/`mouseup` listeners (and their cleanup) that the classic approach requires. HTML5 Drag and Drop was deliberately avoided: it is designed for data transfer, offers poor control over the drag image and coordinates, and is a bad fit for free-form spatial manipulation. Trash-drop detection is a plain rectangle-intersection test between the dragged note and the trash zone's bounding box, evaluated in the drag event handlers.

Rendering is optimized for the drag-heavy workload: each `Note` is wrapped in `React.memo` and receives only stable callbacks, so while a note is dragged only that note re-renders — the state update maps the array but preserves the object identity of every other note. Positions are applied with `transform: translate(...)`, which avoids layout work on every frame. Styling is plain CSS with no runtime cost.

## Tech Stack & Browser Support

- React 19, TypeScript (strict), Vite
- Desktop-only, minimum resolution 1024×768
- Latest Chrome (Windows/Mac), Firefox, Edge
