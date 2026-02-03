# Implementation Plan: MVP Web App

## Phase 1: Project Scaffolding & Basic Setup
- [x] Task: Initialize Vite project with Vue 3 and TypeScript e6a6805
    - [ ] Run `npm create vite@latest . -- --template vue-ts`
    - [ ] Install dependencies: `ant-design-vue`, `beautiful-mermaid`, `codemirror`, `@codemirror/lang-javascript` (or specific mermaid if available), `lucide-vue-next` (for icons)
- [x] Task: Configure basic project structure and Ant Design Vue 0b2d2ac
    - [ ] Set up Ant Design Vue plugin in `main.ts`
    - [ ] Create basic layout component with a header and main content area
- [x] Task: Conductor - User Manual Verification 'Phase 1: Project Scaffolding & Basic Setup' (Protocol in workflow.md) [checkpoint: d2a7237]

## Phase 2: Core Editor & Preview Layout
- [x] Task: Create Split-Screen Layout Component 6763b12
    - [ ] Write Tests: Verify layout renders editor and preview containers
    - [ ] Implement: Use Ant Design Vue or custom CSS for a flexible split pane
- [x] Task: Integrate CodeMirror 6 Editor c4a3db9
    - [ ] Write Tests: Verify editor component mounts and emits changes
    - [ ] Implement: Create a Vue wrapper for CodeMirror
- [x] Task: Integrate beautiful-mermaid Preview 3dd6de8
    - [ ] Write Tests: Verify preview component renders a placeholder or SVG
    - [ ] Implement: Create a component that uses `beautiful-mermaid` to render the editor's content
- [x] Task: Add Editor Collapse Functionality e4179c7
    - [ ] Write Tests: Verify state changes and layout updates when collapsed
    - [ ] Implement: Add a toggle button and transition logic
- [x] Task: Conductor - User Manual Verification 'Phase 2: Core Editor & Preview Layout' (Protocol in workflow.md) [checkpoint: ec8e212]

## Phase 3: Features & Persistence
- [x] Task: Implement Theme Selection 9351262
    - [ ] Write Tests: Verify theme change updates the renderer
    - [ ] Implement: Add a selector in the header and pass theme to `beautiful-mermaid`
- [x] Task: Implement Export Functionality (SVG/PNG) 110f284
    - [ ] Write Tests: Verify export triggers download logic
    - [ ] Implement: Use `beautiful-mermaid` or browser APIs to capture and download the diagram
- [ ] Task: Implement Session History & LocalStorage
    - [ ] Write Tests: Verify data is saved to and loaded from `localStorage`
    - [ ] Implement: Create a history sidebar and auto-save logic
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Features & Persistence' (Protocol in workflow.md)
