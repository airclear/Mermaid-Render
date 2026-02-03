# Product Guidelines

## Design Principles
- **Clarity:** The interface should clearly distinguish between the input (editor) and the output (rendered diagram).
- **Efficiency:** Minimize the number of clicks required to render and export a diagram.
- **Responsiveness:** The real-time preview should feel instantaneous.

## Visual Identity
- **Style:** Clean and modern, following Material Design principles under the brand name **Mermaid Render**.
- **Color Palette:** A professional blue, white, and grey scheme that provides high clarity for both text and diagrams.
- **Typography:** Clear, legible sans-serif fonts (e.g., Roboto or Inter) for the UI, and a monospaced font for the Mermaid editor.

## Tone & Voice
- **Tone:** Professional and Technical. Focus on providing precise feedback and clear instructions.
- **Messaging:** Use standard developer terminology (e.g., "Render," "Export," "Syntax Error").

## Interaction Guidelines
- **Real-time Feedback:** As the user types in the editor, the preview should update immediately if the syntax is valid.
- **Error Handling:** If there's a syntax error, provide a clear, non-intrusive indicator with a helpful error message if possible.
- **Editor Control:** Provide a toggle to collapse the editor pane easily, giving more space for the rendered diagram.

## Data & History
- **Automatic Saving:** Work should be saved periodically and upon significant changes.
- **Persistence:** Use browser `localStorage` to persist the diagram history and the current state across sessions.
- **Privacy:** All processing and storage should happen locally in the user's browser (important for a simple tool).
