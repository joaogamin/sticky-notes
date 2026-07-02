# Sticky Notes Application

A React-based Single Page Application (SPA) for managing sticky notes on a virtual board. This project was developed as a technical assessment focusing on pure React foundations, TypeScript accuracy, and complex mouse-event management without relying on external UI libraries.

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation

1. Clone the repository
2. Install dependencies running:
   npm install
3. Start the development server running:
   npm run dev

## 📋 Features Overview

**Core Features Implemented:**
- [x] Create a new note of specified size at a specified position.
- [x] Change note size by dragging (Resize).
- [x] Move a note by dragging (Drag and Drop).
- [x] Remove a note by dragging it over a predefined "trash" zone.

**Bonus Features (Optional):**
- [ ] Entering/editing note text.
- [ ] Moving notes to front (z-index handling on click/drag).
- [ ] Saving notes to local storage.
- [ ] Different note colors.
- [ ] Saving notes to a mocked asynchronous REST API.

## 🏗️ Architecture & Design Decisions

**State Management:**
The application state is managed deeply within React using simple standard hooks (useState, useRef). I explicitly avoided complex state managers like Redux or Zustand to demonstrate raw React capabilities and keep the bundle size minimal. The main state lives in the App component, holding an array of Note data, effectively making it a single source of truth for all note coordinates, sizes, and content.

**Event Handling & DOM Interaction:**
Handling interactions like drag-to-move and drag-to-resize inherently requires avoiding raw DOM manipulation while keeping the UI responsive. Instead of relying on HTML5 Drag and Drop which can be rigid, I implemented custom mouse event listeners (onMouseDown, onMouseMove, window events). A critical design decision here was to attach the mousemove and mouseup event listeners to the window upon initiating a drag. This ensures the user does not lose control of the element if they move the mouse faster than the React state updates the DOM position.

**UI/UX limitations and approach:**
Because stock UI components were prohibited, I adopted a minimalist, absolute-positioned CSS architecture. The Board is a container, and each Note is an absolutely positioned element. The "Trash" zone acts as a collision-detection area; when a user drops a note, the system calculates if the mouse coordinates intersect with the bounding client rect of the trash zone before removing the note from the global state.

## 🛠️ Built With
- React - UI Library
- TypeScript - Static Typing
- Vite - Build Tool