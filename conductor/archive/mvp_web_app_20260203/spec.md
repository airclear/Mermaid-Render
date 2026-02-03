# Track Specification: MVP Web App

## Overview
This track aims to build the core web application for the Mermaid diagramming tool. It includes a split-screen editor, real-time rendering using `beautiful-mermaid`, theme selection, export functionality, and session history management.

## User Stories
- **Render Mermaid:** As a user, I can type Mermaid code and see a beautifully rendered diagram instantly.
- **Toggle Editor:** As a user, I can collapse the editor to view the diagram in full screen.
- **Change Theme:** As a user, I can select different `beautiful-mermaid` themes to customize my diagram's appearance.
- **Export Diagram:** As a user, I can download my diagram as an SVG or PNG file.
- **Session History:** As a user, my work is automatically saved, and I can access a list of previous diagrams.

## Technical Requirements
- **Framework:** Vue 3 (Composition API) with TypeScript.
- **UI Library:** Ant Design Vue.
- **Editor:** CodeMirror 6.
- **Rendering:** `beautiful-mermaid` library.
- **State/Storage:** Vue reactive state and `localStorage`.
- **Build Tool:** Vite.

## Design
- **Layout:** Horizontal split-screen (Editor on left, Preview on right).
- **Styling:** Material Design inspired using Ant Design Vue.
- **Responsive:** Adjusts layout for smaller screens.

## Acceptance Criteria
- CodeMirror editor correctly highlights/supports Mermaid syntax (or basic text as fallback).
- `beautiful-mermaid` renders the diagram in the preview pane.
- Export buttons successfully trigger a download of the current diagram.
- Theme selector updates the rendered diagram's style.
- History sidebar displays past sessions and allows switching between them.
- Editor collapse/expand functionality works smoothly.
